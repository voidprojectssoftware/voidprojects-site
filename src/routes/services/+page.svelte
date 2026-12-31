<script lang="ts">
	import { onMount } from 'svelte';
	import {
		ArrowRight,
		Bot,
		GraduationCap,
		Globe,
		LifeBuoy,
		RefreshCcw,
		type Icon as IconType
	} from '@lucide/svelte';
	import { SiteHeader } from '$lib/components/site-header/index.js';
	import OrbitMark from '$lib/brand/OrbitMark.svelte';
	import { Section } from '$lib/components/voidprojects/section/index.js';
	import { GlassCard } from '$lib/components/voidprojects/glass-card/index.js';
	import { DriftFloat } from '$lib/components/drift-float/index.js';
	import { ContactForm } from '$lib/components/contact-form/index.js';
	import { JsonLd } from '$lib/components/json-ld/index.js';
	import { PageMeta } from '$lib/components/page-meta/index.js';
	import { NudgeField } from '$lib/nudge/index.js';
	import {
		SERVICES,
		SERVICES_CONTACT,
		SERVICES_HERO,
		SERVICES_WHY,
		type ServiceId
	} from '$lib/content/services.js';
	import { PAGES, servicesJsonLd } from '$lib/seo/site.js';

	const ICONS: Record<ServiceId, typeof IconType> = {
		training: GraduationCap,
		implementation: Bot,
		websites: Globe,
		modernization: RefreshCcw,
		support: LifeBuoy
	};

	// Where each service chip floats around the headline from xl up (relative to the hero).
	const SPOTS = [
		'xl:top-28 xl:left-12 2xl:left-36',
		'xl:top-24 xl:right-14 2xl:right-40',
		'xl:bottom-28 xl:left-28 2xl:left-60',
		'xl:bottom-20 xl:right-24 2xl:right-56',
		'xl:top-1/2 xl:right-4 2xl:right-16'
	];
	// A staggered column offset so the grid reads as cards adrift, not a table.
	const OFFSET = ['', 'lg:translate-y-10', 'lg:-translate-y-4', 'lg:translate-y-6', ''];

	// The cards lean away from the cursor and drift back, like the homepage title.
	const field = new NudgeField({
		radius: 140,
		push: 0.22,
		stiffness: 0.04,
		mass: 9,
		maxOffset: 10
	});
	const nudge = (el: HTMLElement) => ({ destroy: field.register(el) });
	onMount(() => {
		field.enable();
		return () => field.destroy();
	});

	let contactSent = $state(false);
</script>

<svelte:head>
	<PageMeta meta={PAGES.services} />
	<JsonLd data={servicesJsonLd()} />
</svelte:head>

<SiteHeader />

<main id="main-content" class="flex flex-col">
	<Section
		wide
		class="relative isolate items-center overflow-x-clip pt-24 pb-20 text-center sm:pt-36 sm:pb-28 xl:min-h-[44rem] xl:justify-center"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
			aria-hidden="true"
		>
			<OrbitMark class="size-[22rem] opacity-[0.07] sm:size-[36rem]" />
		</div>
		<h1 class="text-5xl font-bold tracking-tight sm:text-7xl">{SERVICES_HERO.title}</h1>
		<p class="pt-6 text-2xl font-semibold tracking-tight text-balance text-primary sm:text-3xl">
			{SERVICES_HERO.tagline}
		</p>
		<p class="max-w-2xl pt-5 text-lg leading-relaxed text-balance text-foreground/70">
			{SERVICES_HERO.body}
		</p>
		<div class="flex flex-wrap justify-center gap-3 pt-10">
			<a
				href="#contact"
				class="inline-flex h-11 items-center rounded-full bg-primary-strong px-6 text-sm font-semibold text-white hover:bg-primary-strong/85"
				>Talk to an engineer</a
			>
			<a
				href="#services"
				class="inline-flex h-11 items-center rounded-full border border-foreground/15 px-6 text-sm font-semibold hover:bg-foreground/5"
				>See every service</a
			>
		</div>
		<!-- The services orbit the headline from xl up; below that they sit in a row under it. -->
		<ul class="flex flex-wrap justify-center gap-3 pt-12 xl:contents">
			{#each SERVICES as s, i (s.id)}
				{@const Icon = ICONS[s.id]}
				<li class="xl:absolute {SPOTS[i]}">
					<DriftFloat phase={i * 1.3} rise={10} period={4.6 + i * 0.4}>
						<a
							href={s.href}
							use:nudge
							class="inline-flex items-center gap-2 rounded-full bg-background/40 px-4 py-2 text-sm font-semibold ring-1 ring-foreground/12 backdrop-blur-sm transition-colors hover:text-primary hover:ring-primary/50"
						>
							<Icon class="size-4 text-primary" aria-hidden="true" />{s.title}
						</a>
					</DriftFloat>
				</li>
			{/each}
		</ul>
	</Section>

	<Section wide class="pb-28">
		<div id="services" class="grid scroll-mt-24 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each SERVICES as s, i (s.id)}
				{@const Icon = ICONS[s.id]}
				<div class="{OFFSET[i]} {i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}">
					<DriftFloat phase={i * 1.7} rise={7}>
						<a href={s.href} use:nudge class="group block h-full">
							<GlassCard class="h-full gap-4 p-6 sm:p-7">
								<span
									class="grid size-11 place-items-center rounded-2xl bg-primary/15 text-primary"
								>
									<Icon class="size-5" aria-hidden="true" />
								</span>
								<h2 class="pt-1 text-2xl font-bold tracking-tight">{s.title}</h2>
								<p class="leading-relaxed text-foreground/70">{s.body}</p>
								<div class="mt-auto flex flex-col gap-1 pt-3">
									<p class="text-3xl font-bold tracking-tight text-primary">{s.price}</p>
									{#if s.priceNote}<p class="text-sm text-foreground/55">{s.priceNote}</p>{/if}
								</div>
								<span
									class="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary group-hover:gap-3"
									>{s.cta}
									<ArrowRight class="size-4 transition-all" aria-hidden="true" /></span
								>
							</GlassCard>
						</a>
					</DriftFloat>
				</div>
			{/each}
		</div>
	</Section>

	<Section wide class="items-center pb-28">
		<div class="flex max-w-3xl flex-col items-center gap-4 pb-12 text-center">
			<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
				AI doesn’t have to replace people. It can make room for them.
			</h2>
			<p class="text-lg leading-relaxed text-balance text-foreground/65">
				Every service here comes back to that: hand the busywork to AI, and give the time back to
				the people who matter.
			</p>
		</div>
		<div class="grid w-full gap-5 md:grid-cols-3">
			{#each SERVICES_WHY as w, i (w.title)}
				<DriftFloat phase={i * -1.1} rise={6}>
					<GlassCard class="h-full gap-3 p-6">
						<h3 class="text-lg font-semibold">{w.title}</h3>
						<p class="text-sm leading-relaxed text-foreground/65">{w.body}</p>
					</GlassCard>
				</DriftFloat>
			{/each}
		</div>
	</Section>

	<Section wide class="items-center pb-28">
		<div id="contact" class="w-full max-w-2xl scroll-mt-24">
			<GlassCard class="gap-6 p-6 sm:p-10">
				{#if !contactSent}
					<div class="flex flex-col gap-2">
						<h2 class="text-3xl font-bold tracking-tight">{SERVICES_CONTACT.title}</h2>
						<p class="text-foreground/65">{SERVICES_CONTACT.body}</p>
					</div>
				{/if}
				<ContactForm
					bind:sent={contactSent}
					legend="This is for"
					placeholder="What you need, in your own words."
					initialMessage={SERVICES_CONTACT.message}
				/>
			</GlassCard>
		</div>
		<p class="pt-16 text-sm text-foreground/60">
			Why does everything here float? <a
				href="/about/brand"
				class="underline underline-offset-4 hover:text-primary">About our brand</a
			>
		</p>
	</Section>
</main>
