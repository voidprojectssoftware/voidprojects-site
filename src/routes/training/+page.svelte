<script lang="ts">
	import {
		BadgeCheck,
		Building2,
		LifeBuoy,
		MapPin,
		ShieldCheck,
		Store,
		User
	} from '@lucide/svelte';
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
		TRAINING_TRUST,
		groupFrom
	} from '$lib/content/training.js';
	import { PAGES, trainingJsonLd } from '$lib/seo/site.js';

	const GROUP_ICONS = { individuals: User, 'small-businesses': Store, enterprises: Building2 };
	const link = 'font-medium text-primary underline-offset-4 hover:underline';
	let contactSent = $state(false);

	// Where each audience card floats around the headline from xl up (relative to the hero).
	const SPOTS = [
		'xl:absolute xl:top-32 xl:left-10 2xl:left-32',
		'xl:absolute xl:top-72 xl:right-10 2xl:right-32',
		'xl:absolute xl:bottom-20 xl:left-24 2xl:left-52'
	];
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
		class="relative isolate items-center overflow-x-clip pt-24 pb-24 text-center sm:pt-36 sm:pb-32 xl:min-h-[44rem] xl:justify-center"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
			aria-hidden="true"
		>
			<OrbitMark class="size-[22rem] opacity-[0.06] sm:size-[34rem]" />
		</div>
		<h1 class="text-4xl font-bold tracking-tight sm:text-6xl">{TRAINING_HERO.title}</h1>
		<p
			class="max-w-3xl pt-6 text-2xl font-semibold tracking-tight text-balance text-primary sm:text-3xl xl:max-w-2xl"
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
		<!-- The three audiences float around the headline from xl up; below that they
		     sit in a row under the buttons. Each jumps to its packages. -->
		<ul class="grid w-full max-w-4xl gap-3 pt-12 sm:grid-cols-3 xl:contents">
			{#each TRAINING_GROUPS as g, i (g.id)}
				{@const Icon = GROUP_ICONS[g.id]}
				{@const from = groupFrom(g)}
				<li class="drift {SPOTS[i]}" style="animation-delay: {i * -2.3}s">
					<a
						href="#{g.id}"
						class="flex items-center gap-3 rounded-2xl bg-background/50 p-3.5 text-left ring-1 ring-foreground/12 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-primary/12 hover:ring-primary/50 xl:w-60"
					>
						<span
							class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/20 text-primary"
						>
							<Icon class="size-5" aria-hidden="true" />
						</span>
						<span class="flex flex-col">
							<span class="font-semibold">{g.title}</span>
							<span class="text-xs leading-snug text-foreground/60">{g.short}</span>
							{#if from}
								<span class="pt-0.5 text-xs font-semibold text-primary">{from}</span>
							{/if}
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</Section>

	<Section wide class="pb-20">
		<div
			class="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-3xl bg-linear-to-br from-primary/18 via-primary/6 to-transparent p-6 text-center ring-1 ring-primary/35 sm:flex-row sm:p-8 sm:text-left"
		>
			<span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/20 text-primary">
				<BadgeCheck class="size-6" aria-hidden="true" />
			</span>
			<div class="flex flex-col gap-1">
				<h2 class="text-xl font-bold tracking-tight">{TRAINING_TRUST.title}</h2>
				<p class="leading-relaxed text-foreground/70">
					<strong class="font-bold text-primary">{TRAINING_TRUST.emphasis}</strong>
					{TRAINING_TRUST.body}
				</p>
			</div>
		</div>
	</Section>

	<Section wide class="pb-4">
		<div
			id="packages"
			class="mx-auto flex max-w-2xl scroll-mt-24 flex-col items-center gap-3 pb-6 text-center"
		>
			<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">Packages</h2>
			<p class="text-lg leading-relaxed text-balance text-foreground/65">
				Any package can add a Support Block whenever you need more help.
			</p>
		</div>
	</Section>

	{#each TRAINING_GROUPS as group (group.id)}
		{@const Icon = GROUP_ICONS[group.id]}
		<Section wide class="pb-20">
			<div id={group.id} class="flex scroll-mt-24 flex-col gap-3 pb-8">
				<span class="grid size-12 place-items-center rounded-2xl bg-primary/20 text-primary">
					<Icon class="size-6" aria-hidden="true" />
				</span>
				<h2 class="pt-2 text-3xl font-bold tracking-tight">{group.title}</h2>
				<p class="max-w-2xl text-lg leading-relaxed text-foreground/65">{group.lead}</p>
				{#if group.trust}
					<p
						class="mt-2 flex max-w-3xl items-start gap-3 rounded-2xl bg-primary/10 p-4 text-sm leading-relaxed text-foreground/80 ring-1 ring-primary/30"
					>
						<ShieldCheck class="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
						<span>{group.trust}</span>
					</p>
				{/if}
			</div>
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
			{#if group.bundle}
				{@const b = group.bundle}
				<div
					class="mt-5 grid gap-6 rounded-3xl bg-linear-to-br from-primary/18 via-primary/6 to-transparent p-6 ring-1 ring-primary/40 sm:p-8 lg:grid-cols-[1fr_2fr_auto] lg:items-center lg:gap-10"
				>
					<div class="flex flex-col gap-2">
						<h3 class="text-2xl font-bold tracking-tight">{b.name}</h3>
						<p class="text-sm leading-relaxed text-foreground/70">{b.body}</p>
					</div>
					<ol class="grid gap-3 sm:grid-cols-3">
						{#each b.steps as step, i (step.name)}
							<li
								class="flex flex-col gap-1 rounded-2xl bg-background/40 p-4 ring-1 ring-foreground/10"
							>
								<span class="text-xs font-semibold text-primary">Step {i + 1}</span>
								<span class="font-semibold">{step.name}</span>
								<span class="text-xs leading-relaxed text-foreground/60">{step.body}</span>
							</li>
						{/each}
					</ol>
					<div class="flex flex-col gap-1 lg:text-right">
						<p class="text-3xl font-bold tracking-tight whitespace-nowrap">{b.price}</p>
						{#if b.priceNote}
							<p class="max-w-56 text-xs leading-relaxed text-foreground/55 lg:ml-auto">
								{b.priceNote}
							</p>
						{/if}
					</div>
				</div>
			{/if}
			{#if group.note}
				<p class="pt-6 text-sm leading-relaxed text-foreground/65">
					{group.note}
					<a href="/websites" class={link}>About our websites</a>
				</p>
			{/if}
		</Section>
	{/each}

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
		<div
			id="support"
			class="grid scroll-mt-24 gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16"
		>
			<div class="flex flex-col gap-3">
				<span class="grid size-12 place-items-center rounded-2xl bg-primary/20 text-primary">
					<LifeBuoy class="size-6" aria-hidden="true" />
				</span>
				<p class="pt-2 text-sm font-semibold text-primary">{TRAINING_SUPPORT.lead}</p>
				<h2 class="text-3xl font-bold tracking-tight">{TRAINING_SUPPORT.title}</h2>
				<p class="leading-relaxed text-foreground/65">{TRAINING_SUPPORT.body}</p>
				<p class="text-sm text-foreground/55">{TRAINING_SUPPORT.terms}</p>
			</div>
			<ul class="grid gap-4 sm:grid-cols-2">
				{#each TRAINING_SUPPORT.blocks as block (block.hours)}
					<li>
						<GlassCard class="h-full items-start gap-1 p-6">
							<p class="text-sm font-semibold text-foreground/70">{block.hours} hours</p>
							<p class="text-3xl font-bold tracking-tight">{block.price}</p>
							{#if block.note}
								<p class="text-xs font-semibold text-primary">{block.note}</p>
							{/if}
						</GlassCard>
					</li>
				{/each}
				<li>
					<a href="#contact" class="block h-full rounded-4xl transition hover:-translate-y-1">
						<GlassCard class="h-full items-start gap-1 p-6">
							<p class="text-sm font-semibold text-foreground/70">{TRAINING_SUPPORT.quote.label}</p>
							<p class="text-3xl font-bold tracking-tight">{TRAINING_SUPPORT.quote.price}</p>
							<p class="text-xs font-semibold text-primary">{TRAINING_SUPPORT.quote.note}</p>
						</GlassCard>
					</a>
				</li>
			</ul>
		</div>
	</Section>

	<Section wide class="pb-24">
		<GlassCard id="formats" class="scroll-mt-24 gap-3 p-6 sm:p-10">
			<div class="flex flex-col gap-3">
				<span class="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
					<MapPin class="size-5" aria-hidden="true" />
				</span>
				<h2 class="pt-1 text-2xl font-bold tracking-tight">{TRAINING_FORMATS.title}</h2>
				<p class="leading-relaxed text-foreground/65">{TRAINING_FORMATS.body}</p>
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

<style>
	/* A slow bob, offset per card by its inline delay; still under reduced motion. */
	.drift {
		animation: drift 7s ease-in-out infinite alternate;
	}
	@keyframes drift {
		from {
			translate: 0 -6px;
		}
		to {
			translate: 0 8px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.drift {
			animation: none;
		}
	}
</style>
