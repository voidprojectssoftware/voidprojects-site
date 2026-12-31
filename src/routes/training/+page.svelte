<script lang="ts">
	import { onMount } from 'svelte';
	import { Building2, LifeBuoy, MapPin, Store, User } from '@lucide/svelte';
	import { SiteHeader } from '$lib/components/site-header/index.js';
	import OrbitMark from '$lib/brand/OrbitMark.svelte';
	import { Section } from '$lib/components/voidprojects/section/index.js';
	import { GlassCard } from '$lib/components/voidprojects/glass-card/index.js';
	import { ContactForm } from '$lib/components/contact-form/index.js';
	import { JsonLd } from '$lib/components/json-ld/index.js';
	import { PageMeta } from '$lib/components/page-meta/index.js';
	import {
		TRAINING_CONTACT,
		TRAINING_FORMATS,
		TRAINING_GROUPS,
		TRAINING_HERO,
		TRAINING_INTRO,
		TRAINING_STEPS,
		TRAINING_SUPPORT,
		groupFrom,
		type TrainingGroup
	} from '$lib/content/training.js';
	import { PAGES, trainingJsonLd } from '$lib/seo/site.js';

	const GROUP_ICONS = { individuals: User, 'small-businesses': Store, enterprises: Building2 };
	const link = 'font-medium text-primary underline-offset-4 hover:underline';
	let contactSent = $state(false);

	type GroupId = TrainingGroup['id'];
	const IDS = TRAINING_GROUPS.map((g) => g.id);
	let selected = $state<GroupId>(IDS[0]);

	function select(id: GroupId, focus = false) {
		selected = id;
		history.replaceState(history.state, '', `#${id}`);
		if (focus) document.getElementById(`tab-${id}`)?.focus();
	}

	// Arrow keys, Home and End move between tabs, as the ARIA tabs pattern expects.
	function onTabKey(e: KeyboardEvent, i: number) {
		const n = IDS.length;
		const next = {
			ArrowRight: (i + 1) % n,
			ArrowDown: (i + 1) % n,
			ArrowLeft: (i - 1 + n) % n,
			ArrowUp: (i - 1 + n) % n,
			Home: 0,
			End: n - 1
		}[e.key];
		if (next === undefined) return;
		e.preventDefault();
		select(IDS[next], true);
	}

	// A link to #small-businesses (or a JSON-LD offer url) opens on that tab.
	onMount(() => {
		const fromHash = () => {
			const id = location.hash.slice(1) as GroupId;
			if (IDS.includes(id)) selected = id;
		};
		fromHash();
		addEventListener('hashchange', fromHash);
		return () => removeEventListener('hashchange', fromHash);
	});
</script>

<svelte:head>
	<PageMeta meta={PAGES.training} />
	<JsonLd data={trainingJsonLd()} />
</svelte:head>

<SiteHeader />

<main id="main-content" class="flex flex-col">
	<!-- Order follows the visitor's questions: what is it, which package is mine and what
	     it costs, how does it go, remote or in person, let's talk. -->
	<Section
		wide
		class="relative isolate items-center overflow-x-clip pt-24 pb-24 text-center sm:pt-36 sm:pb-32"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
			aria-hidden="true"
		>
			<OrbitMark class="size-[22rem] opacity-[0.06] sm:size-[34rem]" />
		</div>
		<h1 class="text-4xl font-bold tracking-tight sm:text-6xl">{TRAINING_HERO.title}</h1>
		<p
			class="max-w-3xl pt-6 text-2xl font-semibold tracking-tight text-balance text-primary sm:text-3xl"
		>
			{TRAINING_HERO.tagline}
		</p>
		<p class="pt-4 text-foreground/65">{TRAINING_HERO.where}</p>
		<div class="flex flex-wrap justify-center gap-3 pt-10">
			<a
				href="#contact"
				class="inline-flex h-11 items-center rounded-full bg-primary-strong px-6 text-sm font-semibold text-white hover:bg-primary-strong/85"
				>Start the conversation</a
			>
			<a
				href="#packages"
				class="inline-flex h-11 items-center rounded-full border border-foreground/15 px-6 text-sm font-semibold hover:bg-foreground/5"
				>See the packages</a
			>
		</div>
	</Section>

	<Section wide class="pb-24">
		<div
			id="packages"
			class="mx-auto flex max-w-2xl scroll-mt-24 flex-col items-center gap-3 pb-10 text-center"
		>
			<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">Who’s the training for?</h2>
			<p class="text-lg leading-relaxed text-balance text-foreground/65">
				Pick one to see its packages. Every package can add ongoing support once the training ends.
			</p>
		</div>
		<!-- Tabs: every panel is in the prerendered HTML, so the hidden ones still read
		     without script; the hash (#individuals and so on) picks one on load. -->
		<div role="tablist" aria-label="Who the training is for" class="grid gap-4 md:grid-cols-3">
			{#each TRAINING_GROUPS as g, i (g.id)}
				{@const Icon = GROUP_ICONS[g.id]}
				{@const from = groupFrom(g)}
				{@const active = g.id === selected}
				<button
					type="button"
					role="tab"
					id="tab-{g.id}"
					aria-selected={active}
					aria-controls={g.id}
					tabindex={active ? 0 : -1}
					onclick={() => select(g.id)}
					onkeydown={(e) => onTabKey(e, i)}
					class="group flex items-start gap-4 rounded-3xl p-5 text-left ring-1 transition duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-6 {active
						? 'bg-primary/14 ring-primary/60'
						: 'bg-foreground/4 ring-foreground/10 hover:-translate-y-0.5 hover:bg-primary/8 hover:ring-primary/35'}"
				>
					<span
						class="grid size-12 shrink-0 place-items-center rounded-2xl transition-colors {active
							? 'bg-primary text-white'
							: 'bg-primary/15 text-primary'}"
					>
						<Icon class="size-6" aria-hidden="true" />
					</span>
					<span class="flex flex-col gap-1">
						<span class="text-lg font-semibold">{g.title}</span>
						<span class="text-sm leading-snug text-foreground/65">{g.short}</span>
						{#if from}
							<span class="pt-1 text-sm font-semibold text-primary">{from}</span>
						{/if}
					</span>
				</button>
			{/each}
		</div>
		{#each TRAINING_GROUPS as group (group.id)}
			<div
				role="tabpanel"
				id={group.id}
				aria-labelledby="tab-{group.id}"
				hidden={group.id !== selected}
				class="scroll-mt-24 pt-10"
			>
				<p class="max-w-2xl pb-6 text-lg leading-relaxed text-foreground/70">{group.lead}</p>
				<div class="grid gap-5 {group.packages.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}">
					{#each group.packages as pkg (pkg.name)}
						<GlassCard class="gap-3 p-6">
							<h3 class="text-xl font-semibold">{pkg.name}</h3>
							<p class="text-sm font-medium text-primary">{pkg.suits}</p>
							<p class="text-sm leading-relaxed text-foreground/65">{pkg.body}</p>
							<div class="mt-auto flex flex-col gap-1 border-t border-foreground/10 pt-4">
								<p class="text-2xl font-bold tracking-tight">{pkg.price}</p>
								{#if pkg.priceNote}
									<p class="text-xs leading-relaxed text-foreground/55">{pkg.priceNote}</p>
								{/if}
							</div>
						</GlassCard>
					{/each}
				</div>
				{#if group.note}
					<p class="pt-6 text-sm leading-relaxed text-foreground/65">
						{group.note}
						<a href="/websites" class={link}>About our websites</a>
					</p>
				{/if}
			</div>
		{/each}
	</Section>

	<Section wide class="pb-24">
		<div class="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
			<div class="flex flex-col gap-4">
				<h2 class="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
					{TRAINING_INTRO.title}
				</h2>
				{#each TRAINING_INTRO.body as line, i (line)}
					<p
						class="leading-relaxed {i === 0 ? 'text-lg text-foreground/70' : 'text-foreground/65'}"
					>
						{line}
					</p>
				{/each}
			</div>
			<ol class="grid gap-4 sm:grid-cols-2" aria-label="How training runs">
				{#each TRAINING_STEPS as step, i (step.title)}
					<li>
						<GlassCard class="h-full gap-2 p-5">
							<span
								class="grid size-9 place-items-center rounded-lg bg-primary/15 text-sm font-bold text-primary"
								aria-hidden="true">{i + 1}</span
							>
							<h3 class="pt-1 font-semibold">{step.title}</h3>
							<p class="text-sm leading-relaxed text-foreground/65">{step.body}</p>
						</GlassCard>
					</li>
				{/each}
			</ol>
		</div>
	</Section>

	<Section wide class="pb-24">
		<GlassCard
			id="formats"
			class="grid scroll-mt-24 gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:items-start lg:gap-16"
		>
			<div class="flex flex-col gap-3">
				<span class="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
					<MapPin class="size-5" aria-hidden="true" />
				</span>
				<h2 class="pt-1 text-2xl font-bold tracking-tight">{TRAINING_FORMATS.title}</h2>
				<p class="leading-relaxed text-foreground/65">{TRAINING_FORMATS.body}</p>
			</div>
			<div class="flex flex-col gap-3">
				<span class="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
					<LifeBuoy class="size-5" aria-hidden="true" />
				</span>
				<h2 class="pt-1 text-2xl font-bold tracking-tight">{TRAINING_SUPPORT.title}</h2>
				<p class="leading-relaxed text-foreground/65">{TRAINING_SUPPORT.body}</p>
				<p class="text-2xl font-bold tracking-tight">{TRAINING_SUPPORT.price}</p>
			</div>
		</GlassCard>
	</Section>

	<Section wide class="items-center pb-24">
		<div id="contact" class="w-full max-w-2xl scroll-mt-24">
			<GlassCard class="gap-6 p-6 sm:p-10">
				{#if !contactSent}
					<div class="flex flex-col gap-2">
						<h2 class="text-3xl font-bold tracking-tight">{TRAINING_CONTACT.title}</h2>
						<p class="text-foreground/65">{TRAINING_CONTACT.body}</p>
					</div>
				{/if}
				<ContactForm
					bind:sent={contactSent}
					initialKind="A business"
					initialMessage={TRAINING_CONTACT.message}
					legend="This is for"
					placeholder="Who the training is for and what you'd like help with."
				/>
			</GlassCard>
		</div>
	</Section>
</main>
