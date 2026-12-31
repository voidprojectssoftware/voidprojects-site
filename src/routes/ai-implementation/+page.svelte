<script lang="ts">
	import { onMount } from 'svelte';
	import { ArrowRight, ShieldCheck } from '@lucide/svelte';
	import { SiteHeader } from '$lib/components/site-header/index.js';
	import OrbitMark from '$lib/brand/OrbitMark.svelte';
	import { Section } from '$lib/components/voidprojects/section/index.js';
	import { GlassCard } from '$lib/components/voidprojects/glass-card/index.js';
	import { DriftFloat } from '$lib/components/drift-float/index.js';
	import { ContactForm } from '$lib/components/contact-form/index.js';
	import { JsonLd } from '$lib/components/json-ld/index.js';
	import { PageMeta } from '$lib/components/page-meta/index.js';
	import { NudgeField } from '$lib/nudge/index.js';
	import { IMPLEMENTATION, SERVICES_WHY } from '$lib/content/services.js';
	import { PAGES, implementationJsonLd } from '$lib/seo/site.js';

	const { hero, examples, steps, safety, pricing, contact } = IMPLEMENTATION;
	const link = 'font-medium text-primary underline-offset-4 hover:underline';

	// From xl up the examples float around the headline; below that they form a grid under it.
	const SPOTS = [
		'xl:top-28 xl:left-8 2xl:left-28',
		'xl:top-24 xl:right-10 2xl:right-32',
		'xl:top-[46%] xl:left-2 2xl:left-14',
		'xl:top-[48%] xl:right-0 2xl:right-12',
		'xl:bottom-16 xl:left-20 2xl:left-48',
		'xl:bottom-12 xl:right-20 2xl:right-48'
	];

	const field = new NudgeField({
		radius: 130,
		push: 0.24,
		stiffness: 0.04,
		mass: 8,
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
	<PageMeta meta={PAGES.implementation} />
	<JsonLd data={implementationJsonLd()} />
</svelte:head>

<SiteHeader />

<main id="main-content" class="flex flex-col">
	<Section
		wide
		class="relative isolate items-center overflow-x-clip pt-24 pb-20 text-center sm:pt-36 sm:pb-28 xl:min-h-[46rem] xl:justify-center"
	>
		<div
			class="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
			aria-hidden="true"
		>
			<OrbitMark class="size-[22rem] opacity-[0.07] sm:size-[34rem]" />
		</div>
		<h1 class="text-5xl font-bold tracking-tight sm:text-7xl">{hero.title}</h1>
		<p class="pt-6 text-2xl font-semibold tracking-tight text-balance text-primary sm:text-3xl">
			{hero.tagline}
		</p>
		<p class="max-w-xl pt-5 text-lg leading-relaxed text-balance text-foreground/70">
			{hero.body}
		</p>
		<div class="flex flex-wrap justify-center gap-3 pt-10">
			<a
				href="#contact"
				class="inline-flex h-11 items-center rounded-full bg-primary-strong px-6 text-sm font-semibold text-white hover:bg-primary-strong/85"
				>Find your first win</a
			>
			<a
				href="#pricing"
				class="inline-flex h-11 items-center rounded-full border border-foreground/15 px-6 text-sm font-semibold hover:bg-foreground/5"
				>What it costs</a
			>
		</div>
		<ul class="grid w-full max-w-3xl gap-3 pt-14 sm:grid-cols-2 xl:contents">
			{#each examples as ex, i (ex.title)}
				<li class="xl:absolute xl:w-60 {SPOTS[i]}">
					<DriftFloat phase={i * 1.1} rise={9} period={4.8 + (i % 3) * 0.5}>
						<div
							use:nudge
							class="rounded-2xl bg-background/40 px-4 py-3 text-left ring-1 ring-foreground/10 backdrop-blur-sm"
						>
							<p class="text-sm font-semibold">{ex.title}</p>
							<p class="pt-0.5 text-xs leading-relaxed text-foreground/60">{ex.body}</p>
						</div>
					</DriftFloat>
				</li>
			{/each}
		</ul>
	</Section>

	<Section wide class="pb-28">
		<div class="mx-auto flex max-w-2xl flex-col items-center gap-3 pb-12 text-center">
			<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">How it goes</h2>
			<p class="text-lg leading-relaxed text-balance text-foreground/65">
				One process at a time, built with you, on your real work.
			</p>
		</div>
		<!-- A loose diagonal: each step sits a little lower than the last, like a path through space. -->
		<ol class="grid gap-5 md:grid-cols-5">
			{#each steps as step, i (step.title)}
				<li style:--drop="{i * 1.5}rem" class="md:translate-y-(--drop)">
					<DriftFloat phase={i * 0.9} rise={6}>
						<GlassCard class="h-full gap-2 p-5">
							<span class="text-sm font-semibold text-primary">Step {i + 1}</span>
							<h3 class="text-lg font-semibold">{step.title}</h3>
							<p class="text-sm leading-relaxed text-foreground/65">{step.body}</p>
						</GlassCard>
					</DriftFloat>
				</li>
			{/each}
		</ol>
	</Section>

	<Section wide class="pt-8 pb-28">
		<div class="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
			<div class="flex flex-col gap-4">
				<span class="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
					<ShieldCheck class="size-6" aria-hidden="true" />
				</span>
				<h2 class="text-3xl font-bold tracking-tight">{safety.title}</h2>
				<p class="text-lg leading-relaxed text-foreground/70">{safety.body}</p>
			</div>
			<div class="grid gap-4">
				{#each SERVICES_WHY as w, i (w.title)}
					<DriftFloat phase={i * -1.4} rise={5}>
						<GlassCard class="gap-1 p-5">
							<h3 class="font-semibold">{w.title}</h3>
							<p class="text-sm leading-relaxed text-foreground/65">{w.body}</p>
						</GlassCard>
					</DriftFloat>
				{/each}
			</div>
		</div>
	</Section>

	<Section wide class="pb-28">
		<GlassCard id="pricing" class="scroll-mt-24 gap-8 p-6 sm:p-10">
			<div class="flex flex-col gap-2">
				<h2 class="text-3xl font-bold tracking-tight">What it costs</h2>
				<p class="leading-relaxed text-foreground/65">
					Most jobs start with a walkthrough, so we price what we’ve actually seen.
				</p>
			</div>
			<dl class="grid gap-8 md:grid-cols-2">
				{#each pricing as row (row.title)}
					<div class="flex flex-col gap-2">
						<dt class="text-sm font-semibold text-foreground/70">{row.title}</dt>
						<dd class="flex flex-col gap-2">
							<span class="text-4xl font-bold tracking-tight text-primary">{row.price}</span>
							<span class="leading-relaxed text-foreground/70">{row.body}</span>
							<a href={row.link.href} class="{link} inline-flex items-center gap-1.5 text-sm"
								>{row.link.label} <ArrowRight class="size-3.5" aria-hidden="true" /></a
							>
						</dd>
					</div>
				{/each}
			</dl>
			<p class="text-sm leading-relaxed text-foreground/60">
				Want your team trained before or after? See <a href="/training" class={link}>AI Training</a
				>. Need help along the way? Buy a
				<a href="/training#support" class={link}>Support Block</a>.
			</p>
		</GlassCard>
	</Section>

	<Section wide class="items-center pb-28">
		<div id="contact" class="w-full max-w-2xl scroll-mt-24">
			<GlassCard class="gap-6 p-6 sm:p-10">
				{#if !contactSent}
					<div class="flex flex-col gap-2">
						<h2 class="text-3xl font-bold tracking-tight">{contact.title}</h2>
						<p class="text-foreground/65">{contact.body}</p>
					</div>
				{/if}
				<ContactForm
					bind:sent={contactSent}
					legend="This is for"
					placeholder="The task, who does it today, and how long it takes."
					initialMessage={contact.message}
				/>
			</GlassCard>
		</div>
		<p class="pt-16 text-sm text-foreground/60">
			See everything we do: <a
				href="/services"
				class="underline underline-offset-4 hover:text-primary">All services</a
			>
		</p>
	</Section>
</main>
