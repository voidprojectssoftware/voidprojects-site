<script lang="ts">
	import { onMount } from 'svelte';
	import { Button } from '$lib/components/shadcn/ui/button/index.js';
	import { Section } from '$lib/components/section/index.js';
	import { ChevronDown } from '@lucide/svelte';
	import {
		PhysicsStage,
		GlyphField,
		ProjectCard as ProjectCardActor,
		RelationGraph
	} from '$lib/physics/index.js';
	import { NudgeField } from '$lib/nudge/index.js';
	import { ReducedMotionNotice } from '$lib/components/reduced-motion-notice/index.js';
	import { ProjectCard } from '$lib/components/project-card/index.js';
	import { ScrollTimeline } from '$lib/components/scroll-timeline/index.js';
	import { SiteHeader } from '$lib/components/site-header/index.js';
	import { ProfileCard } from '$lib/components/profile-card/index.js';
	import { GlassCard } from '$lib/components/voidprojects/glass-card/index.js';
	import { headshots } from '$lib/assets/headshots.js';
	import { JsonLd } from '$lib/components/json-ld/index.js';
	import { PageMeta } from '$lib/components/page-meta/index.js';
	import { PAGES, organizationJsonLd } from '$lib/seo/site.js';
	import { serviceById, type ServiceId } from '$lib/content/services.js';

	const team = [
		{
			name: 'Larry Jones',
			src: headshots.larry,
			subrole: 'Constellation Technical Lead',
			skills: ['C#', 'SQL', 'Data Engineering', 'Graph Databases'],
			email: 'larryjones@voidprojects.ai',
			linkedin: 'https://www.linkedin.com/in/lrryjns/',
			desc: larryDesc
		},
		{
			name: 'Blake Hastings',
			src: headshots.blake,
			subrole: 'Protostar Technical Lead',
			skills: ['Agentic Development', 'C#', '.NET', 'Web Dev', 'Agile', 'Enterprise Systems'],
			email: 'blakehastings@voidprojects.ai',
			linkedin: 'https://www.linkedin.com/in/the-blake-hastings/',
			desc: blakeDesc
		},
		{
			name: 'Jackson Torregrossa',
			src: headshots.jackson,
			subrole: 'Full Stack Developer',
			skills: ['C#', 'TypeScript', 'React', 'Svelte', 'Tailwind', 'Front End Design'],
			email: 'jacksontorregrossa@voidprojects.ai',
			linkedin: 'https://www.linkedin.com/in/jackson-torregrossa/',
			desc: jacksonDesc
		}
	];

	let heroRef = $state<HTMLElement | null>(null);
	let githubRef = $state<HTMLElement | null>(null); // the drifting button pair (services + GitHub)
	let warpTargetRef = $state<HTMLElement | null>(null); // the GitHub button alone, where the glyphs warp to

	let scrolled = $state(false);
	// Total page-scroll progress (0-1), mirrored into state so the timeline rail can
	// track it; the same value is fanned to the physics stage in onScroll.
	let scrollProgress = $state(0);
	const DRIFT_THRESHOLD = 0.25;
	const EXIT_THRESHOLD = 0.75;
	const sectionVisible = $derived(scrollProgress >= EXIT_THRESHOLD);

	const heroTitle = 'Void Projects';
	const titleChars = [...heroTitle];

	const heroSubtitle = 'Engineers putting AI to work for you.';
	const subtitleChars = [...heroSubtitle];

	// The shared Matter world. The glyph title and the project cards are actors on
	// it, so the free-floating glyphs actually collide with the heavy cards. Matter
	// itself loads after hydration (see `stage.init()` in onMount).
	const stage = new PhysicsStage();
	const glyphs = new GlyphField({ driftThreshold: DRIFT_THRESHOLD });
	stage.add(glyphs);

	// The services toss in from below one after another as scroll crosses each threshold,
	// stay until the team arrives, and eject back out the bottom on the way up. Their
	// `class` homes spread them out, so a fast scroll can't spawn two in one spot and
	// reduced motion (no physics) still shows them un-stacked.
	const SERVICES_IN = 0.3;
	const SERVICE_STEP = 0.06;
	const serviceCard = (id: ServiceId, cls: string) => {
		const s = serviceById(id);
		return {
			id,
			title: s.title,
			desc: s.short,
			href: s.href,
			cta: s.cta,
			price: s.price,
			class: cls
		};
	};
	const cardDefs = [
		serviceCard('training', 'top-[10%] justify-start pl-4 md:pl-[6%]'),
		serviceCard('implementation', 'top-[30%] justify-end pr-4 md:pr-[6%]'),
		serviceCard('websites', 'top-[50%] justify-start pl-4 md:pl-[22%]'),
		serviceCard('modernization', 'top-[68%] justify-end pr-4 md:pr-[20%]')
	].map((d, i) => ({ ...d, slot: i, threshold: SERVICES_IN + i * SERVICE_STEP }));
	const cards = cardDefs.map((d) => ({
		...d,
		actor: new ProjectCardActor({ threshold: d.threshold, exitThreshold: EXIT_THRESHOLD })
	}));
	for (const c of cards) stage.add(c.actor);

	// Cards toss in at their threshold and finish flying into view just a hair later, so
	// nudge each marker down a touch: reaching the dot then lines up with the card
	// actually showing up, not with the toss threshold.
	const CARD_ARRIVAL_OFFSET = 0.02;

	// The timeline waypoints, in scroll order: "The Void" (where the title glyphs begin
	// drifting apart, an instant trigger with no arrival nudge), one per service, then the team.
	const timelinePoints = [
		{ title: 'The Void', threshold: DRIFT_THRESHOLD },
		...cardDefs.map((d) => ({
			title: d.title,
			threshold: d.threshold,
			arrivalOffset: CARD_ARRIVAL_OFFSET
		})),
		// Needs the nudge too: a card exits on a strict `progress > exitThreshold`
		// (project-card.ts), so a seek landing exactly on it would leave the cards up.
		{ title: 'Meet The Team', threshold: EXIT_THRESHOLD, arrivalOffset: CARD_ARRIVAL_OFFSET }
	];

	// Subtle cursor-repel-with-spring-back at rest. It and the drift take turns on
	// the same glyphs: drift owns them while free-floating/warping, the nudge owns
	// them at rest. The GlyphField fires onActiveChange right as it takes/hands back.
	// Subtle and heavy: a small, short-reaching shove with high inertia and a soft
	// spring, so the glyphs lean away sluggishly and drift back rather than snapping.
	const nudgeField = new NudgeField({
		radius: 85,
		push: 0.32,
		stiffness: 0.05,
		damping: 0.9,
		mass: 7,
		maxOffset: 7
	});
	glyphs.onActiveChange = (active) => (active ? nudgeField.disable() : nudgeField.enable());

	// Svelte action — tag any element that should become a drifting glyph.
	const drift = (el: HTMLElement) => ({ destroy: glyphs.register(el) });

	// Svelte action — tag any element that should react to the cursor at rest.
	const nudge = (el: HTMLElement) => ({ destroy: nudgeField.register(el) });

	// --- The services line -------------------------------------------------------
	// The RelationGraph pulls the cards on screen into a jagged line floating across the
	// middle: each card springs toward its own zigzag slot (the graph's anchor pull, the
	// same spring that pinned the old project card) and neighbours are linked so the line
	// draws between them. Rebuilt as each card arrives or leaves.
	const graph = new RelationGraph({
		repulsion: 0.12, // the slots space the cards; keep the fan-out from shoving them off
		repulsionRadius: 40,
		pulseInterval: 0,
		nodeAnchorStiffness: 0.01,
		nodeAnchorDamping: 0.84
	});
	stage.add(graph);

	// Desktop: across the screen, alternating above and below the middle. Narrow screens:
	// down the screen, alternating left and right of centre.
	const slotFor = (slot: number) => (w: number, h: number) => {
		const t = cards.length > 1 ? slot / (cards.length - 1) : 0.5;
		const up = slot % 2 === 0;
		return w >= 768
			? { x: w * (0.2 + 0.6 * t), y: h * (up ? 0.39 : 0.61) }
			: { x: w * (up ? 0.4 : 0.6), y: h * (0.18 + 0.64 * t) };
	};
	const slotGap = (w: number, h: number) => {
		const a = slotFor(0)(w, h);
		const b = slotFor(1)(w, h);
		return Math.hypot(b.x - a.x, b.y - a.y);
	};
	graph.linkLengthFor = slotGap;
	graph.linkStiffnessFor = () => 0.002; // the slots shape the line; the links only draw it

	function rebuildServicesLine() {
		graph.deactivate();
		const live = cards.filter((c) => cardStates[c.title] === 'active' && c.actor.body);
		if (live.length === 0) return;
		graph.activate({
			clusters: live.map((c) => ({ nodes: [{ body: c.actor.body!, anchor: slotFor(c.slot) }] })),
			links: live.slice(1).map((_, i) => ({ from: i, to: i + 1, clip: 'ab' as const }))
		});
	}

	// The GitHub button docks at the bottom only while a card is on screen, so count cards
	// in flight and toggle the dock as the first arrives / last leaves. Cards go active ->
	// ejecting -> dormant, so count up on 'active', down on 'ejecting'.
	let cardsOnScreen = 0;
	// Latest state per card, by title — the source of truth the introspection hook
	// (`window.driftState()`) reports, so tests assert on real state, not DOM output.
	const cardStates: Record<string, string> = {};
	for (const c of cards) {
		c.actor.onStateChange = (state) => {
			cardStates[c.title] = state;
			if (state === 'active') cardsOnScreen++;
			else if (state === 'ejecting') cardsOnScreen = Math.max(0, cardsOnScreen - 1);
			glyphs.setBottomBiasActive(cardsOnScreen > 0);
			if (state !== 'dormant') rebuildServicesLine();
		};
	}

	const GITHUB_URL = 'https://github.com/voidprojectssoftware';

	// Open in a background tab (Ctrl/Cmd-click an anchor) so the user stays on this
	// page — they don't get yanked away from the animation.
	function openGithubTab() {
		const a = document.createElement('a');
		a.href = GITHUB_URL;
		a.target = '_blank';
		a.rel = 'noopener noreferrer';
		a.style.display = 'none';
		document.body.appendChild(a);
		a.dispatchEvent(
			new MouseEvent('click', {
				bubbles: true,
				cancelable: true,
				view: window,
				ctrlKey: true, // Windows/Linux: background tab
				metaKey: true // macOS: background tab
			})
		);
		a.remove();
	}

	function warpToGithub(event: MouseEvent) {
		// Drop the relationship springs first if the graph is live, so they don't fight
		// the warp as it grabs the glyphs and sucks them into the button.
		graph.deactivate();

		// The button is a real <a target="_blank">, so a native click always opens the
		// tab from a genuine user gesture. Touch devices (notably iOS Safari) block both
		// the deferred open and the synthetic Ctrl/Cmd-click background-tab trick, so let
		// the anchor do its native thing there and skip the warp (the page navigates away
		// anyway). Only enhance on fine-pointer devices where the fancy path works.
		const canEnhance = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
		if (!canEnhance || !githubRef) {
			// Touch path: the native anchor is about to navigate away, so we can't run the
			// warp. Still reset synchronously here (scroll to top, send the glyphs home) so
			// the page is clean when the user switches back to this tab. The hero is pinned,
			// so scrolling to top doesn't shift the restoring glyphs.
			window.scrollTo(0, 0);
			glyphs.return_();
			return;
		}

		// Desktop: keep the user here to watch the warp, then open a background tab.
		// Suck the glyphs into the button first, open GitHub once they land. Reset the
		// scroll at the same time so the page is back at the top (the hero is pinned, so
		// this doesn't shift the restoring glyphs) when the user returns to this tab.
		// A click that beats the physics load waits for it; if Matter never arrives,
		// open the tab anyway rather than swallowing the click.
		event.preventDefault();
		const target = warpTargetRef ?? githubRef;
		stage.init().then(
			() =>
				glyphs.warp(target, () => {
					openGithubTab();
					window.scrollTo(0, 0);
				}),
			openGithubTab
		);
	}

	// Jump the page to a timeline point's scroll position (a project's arrival).
	function seekTo(threshold: number) {
		const scrollable = document.documentElement.scrollHeight - window.innerHeight;
		if (scrollable <= 0) return;
		window.scrollTo({
			top: threshold * scrollable,
			behavior: stage.reduceMotion ? 'auto' : 'smooth'
		});
	}

	onMount(() => {
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		// The scroll fraction at which the first project card tosses in. Below it sits the
		// "limbo" zone: the title has scattered but no project is on screen yet. Scrolling
		// down keeps that give (a beat of scattered glyphs before the projects arrive);
		// scrolling back up past it means the projects have all left, so we glide home to
		// the origin instead of stranding the user in the empty limbo with a broken title.
		const firstCardThreshold = Math.min(...cards.map((c) => c.actor.threshold));

		const measure = () => {
			const y = window.scrollY;
			const scrollable = document.documentElement.scrollHeight - window.innerHeight;
			return { y, progress: scrollable > 0 ? Math.max(0, Math.min(1, y / scrollable)) : 0 };
		};

		// Fetch Matter once the page is idle after hydration, or on the first scroll if
		// that comes sooner. The stage holds any earlier scroll progress and replays it.
		const startPhysics = () =>
			void stage.init().catch((err) => console.warn('[drift] physics failed to load', err));
		const idle = window.requestIdleCallback
			? window.requestIdleCallback(startPhysics, { timeout: 1000 })
			: window.setTimeout(startPhysics, 200);
		const cancelIdle = () =>
			window.cancelIdleCallback ? window.cancelIdleCallback(idle) : window.clearTimeout(idle);

		let last = measure();
		let autoReturning = false;

		const onScroll = () => {
			const { y, progress } = measure();
			scrolled = y > 0;
			scrollProgress = progress;
			startPhysics();
			stage.setScrollProgress(progress);
			// Re-evaluate after setScrollProgress: a card's onStateChange (fired above)
			// may have just changed cardsOnScreen, and sectionVisible already reflects
			// the scrollProgress write above.
			glyphs.setBottomBiasActive(cardsOnScreen > 0 || sectionVisible);

			if (!reduceMotion) {
				if (autoReturning) {
					// Stand down once home, or if the user pushed back down and took over.
					if (y <= 1 || y > last.y) autoReturning = false;
				} else if (last.progress >= firstCardThreshold && progress < firstCardThreshold) {
					// Crossed up out of the projects: glide to the top so the title reforms at
					// the origin rather than leaving the user in the scattered-glyph limbo.
					autoReturning = true;
					window.scrollTo({ top: 0, behavior: 'smooth' });
				}
			}

			last = { y, progress };
		};

		window.addEventListener('scroll', onScroll, { passive: true });

		// At rest the glyphs react to the cursor; drift takes over on scroll/warp.
		nudgeField.enable();

		// Left to drift freely the GitHub button snags in the glyphs and cards (and on
		// mobile a scroll-up swipe plows it to the top, stranding it in zero-g). Tag it so
		// the field docks it down at the bottom-centre, clear of the pile, once a card is up.
		if (githubRef) glyphs.setBottomBias(githubRef);

		// Console-driven debug overlay: `driftDebug()` to show, `driftDebug(false)` to hide.
		// `driftState()` returns a read-only snapshot of the real animation state (card
		// states, whether the graph has formed, the GitHub dock + its rendered centre),
		// so it can be inspected from the console and asserted on without scraping the
		// DOM for incidental output.
		const w = window as typeof window & {
			driftDebug?: (on?: boolean) => void;
			driftState?: () => unknown;
		};
		w.driftDebug = (on = true) => (on ? stage.enableDebug() : stage.disableDebug());
		w.driftState = () => {
			const r = githubRef?.getBoundingClientRect();
			return {
				cards: cards.map((c) => ({ title: c.title, state: cardStates[c.title] ?? 'dormant' })),
				graph: { formed: graph.formed },
				dock: {
					active: cardsOnScreen > 0,
					buttonCenter: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null
				}
			};
		};
		console.info(
			'[drift] run driftDebug() to overlay the physics wireframe, driftState() to read state'
		);

		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelIdle();
			delete w.driftDebug;
			delete w.driftState;
			stage.destroy();
			nudgeField.destroy();
		};
	});
</script>

<svelte:head>
	<PageMeta meta={PAGES.home} />
	<JsonLd data={organizationJsonLd()} />
</svelte:head>

{#snippet larryDesc()}
	<span
		>I'm a seasoned, multi-disciplinary engineer with a broad depth of expertise and experience.
		I've spent time with point-of-sale systems, cash recyclers, and incredibly complex
		enterprise-level microservice architecture.</span
	>
	<span
		>I love to walk for a ridiculous amount of time, play tennis, and aggressively sell my dusty
		music gear.</span
	>
{/snippet}

{#snippet jacksonDesc()}
	<span
		>I thrive off of learning new tech stacks, solving niche problems, and being let loose on an
		end-to-end solution. In particular, I love web-based products and architecting solutions that
		allow me to be creative.</span
	>
	<span
		>My best days usually consist of making music, spending time with my friends and family, and
		reading books related to whatever interests me.</span
	>
{/snippet}

{#snippet blakeDesc()}
	<span
		>I love to engage with emerging technologies, push myself with challenging projects, and
		continually chase the cool stuff. Experimenting with AI agents, automating my life away,
		breaking websites. I do it all passionately!</span
	>
	<span
		>You might find me traveling to new cities, hiking, and camping, always with a computer by my
		side.</span
	>
{/snippet}

<SiteHeader {scrolled}></SiteHeader>
<main id="main-content" class="flex flex-col">
	<Section
		bind:ref={heroRef}
		glass={false}
		class="relative sticky top-16 h-[calc(100dvh-4rem)] items-center justify-center gap-3 overflow-clip"
	>
		<div class="flex flex-col items-center gap-4">
			<div
				class="flex flex-col items-center gap-4 transition-opacity duration-700"
				class:opacity-0={sectionVisible}
				class:pointer-events-none={sectionVisible}
			>
				<h1
					class="pointer-events-none text-5xl font-bold select-none max-[600px]:text-4xl sm:text-7xl lg:text-8xl"
					aria-label={heroTitle}
				>
					{#each titleChars as ch, i (i)}<span
							use:drift
							use:nudge
							aria-hidden="true"
							style="display:inline-block;white-space:pre">{ch === ' ' ? '\u00A0' : ch}</span
						>{/each}
				</h1>
				<p
					class="pointer-events-none px-2 text-center text-lg select-none sm:text-2xl"
					aria-label={heroSubtitle}
				>
					{#each subtitleChars as ch, i (i)}<span
							use:drift
							use:nudge
							aria-hidden="true"
							style="display:inline-block;white-space:pre">{ch === ' ' ? '\u00A0' : ch}</span
						>{/each}
				</p>
			</div>
			<!-- Deliberately outside the fading div above: unlike the title/subtitle, the
			     GitHub button should stay up (and clickable) through the Meet The Team
			     section - z-20 lifts it above that section's own z-10 panel. -->
			<div
				use:drift
				bind:this={githubRef}
				class="relative z-20 flex flex-col items-center gap-1 sm:flex-row sm:gap-3"
			>
				<a
					href="/services"
					draggable="false"
					class="inline-flex h-12 items-center rounded-full bg-primary-strong px-6 text-lg font-semibold whitespace-nowrap text-white hover:bg-primary-strong/85"
					>See what we do</a
				>
				<span bind:this={warpTargetRef} class="inline-block">
					<Button
						href={GITHUB_URL}
						target="_blank"
						rel="noopener noreferrer"
						draggable={false}
						variant="ghost"
						size="lg"
						class="group/github h-auto cursor-pointer gap-2.5 px-5 py-3 text-xl font-semibold text-primary hover:bg-primary/10 hover:text-primary"
						onclick={warpToGithub}
					>
						<svg
							class="size-6 transition-transform group-hover/github:scale-110"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<path
								d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
							/>
						</svg>
						Warp to Github
					</Button>
				</span>
			</div>
		</div>
		{#each cards as card (card.title)}
			<ProjectCard
				actor={card.actor}
				title={card.title}
				desc={card.desc}
				href={card.href}
				cta={card.cta}
				price={card.price}
				class={card.class}
			/>
		{/each}
		<div
			class="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 transition-opacity duration-300 select-none"
			class:opacity-0={scrolled}
			class:pointer-events-none={scrolled}
			aria-hidden={scrolled}
		>
			<span class="text-sm tracking-wide opacity-70">Scroll for what we do</span>
			<ChevronDown class="size-6 animate-bounce opacity-70" />
		</div>
		<div
			class="absolute inset-0 z-10 mb-10 flex flex-col items-center justify-center transition-opacity duration-700"
			class:opacity-0={!sectionVisible}
			class:pointer-events-none={!sectionVisible}
			aria-hidden={!sectionVisible}
		>
			<div
				class="grid w-full max-w-6xl grid-cols-1 items-start gap-3 px-4 lg:grid-cols-3 lg:gap-6 lg:px-8"
			>
				{#each team as member, i (member.name)}
					<div class="team-float" style:animation-delay="{i * -1.7}s">
						<GlassCard class="gap-0 bg-background/55 p-4 backdrop-blur-sm lg:p-6">
							<ProfileCard
								layout="vertical"
								src={member.src}
								alt={member.name}
								name={member.name}
								role="Co-Founder"
								subrole={member.subrole}
								skills={member.skills}
								linkedin={member.linkedin}
								desc={member.desc}
							/>
						</GlassCard>
					</div>
				{/each}
			</div>
			<a
				href="/services"
				class="mt-8 inline-flex h-11 items-center rounded-full border border-foreground/20 bg-background/40 px-6 text-sm font-semibold backdrop-blur-sm hover:border-primary/60 hover:text-primary"
				>Work with us: see our services →</a
			>
		</div>
	</Section>
	<div class="h-1250"></div>
</main>

<ScrollTimeline
	points={timelinePoints}
	progress={scrollProgress}
	visible={scrolled}
	onSeek={seekTo}
/>

<ReducedMotionNotice />

<style>
	/* Same idle bob as the never-grid scenes; each card runs on its own phase. */
	.team-float {
		animation: team-float 5.2s ease-in-out infinite alternate;
	}
	@keyframes team-float {
		from {
			translate: 0 0;
		}
		to {
			translate: 0 -8px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.team-float {
			animation: none;
		}
	}
</style>
