<script lang="ts">
	import { onMount } from 'svelte';
	import { SiteHeader } from '$lib/components/site-header/index.js';
	import OrbitMark from '$lib/brand/OrbitMark.svelte';
	import { Section } from '$lib/components/voidprojects/section/index.js';
	import { GlassCard } from '$lib/components/voidprojects/glass-card/index.js';
	import { DriftFloat } from '$lib/components/drift-float/index.js';
	import { ContactForm } from '$lib/components/contact-form/index.js';
	import { JsonLd } from '$lib/components/json-ld/index.js';
	import { PageMeta } from '$lib/components/page-meta/index.js';
	import { NudgeField } from '$lib/nudge/index.js';
	import { MODERNIZATION } from '$lib/content/services.js';
	import { PAGES, modernizationJsonLd } from '$lib/seo/site.js';

	const { hero, signs, steps, gains, pricing, contact } = MODERNIZATION;
	const link = 'font-medium text-primary underline-offset-4 hover:underline';

	// From xl up the warning signs drift around the headline, struck through once read.
	const SPOTS = [
		'xl:top-28 xl:left-10 2xl:left-32',
		'xl:top-32 xl:right-8 2xl:right-28',
		'xl:top-[52%] xl:left-0 2xl:left-12',
		'xl:bottom-20 xl:left-28 2xl:left-56',
		'xl:bottom-24 xl:right-16 2xl:right-44'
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
	<PageMeta meta={PAGES.modernization} />
	<JsonLd data={modernizationJsonLd()} />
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
			<OrbitMark class="size-[22rem] opacity-[0.07] sm:size-[34rem]" />
		</div>
		<h1 class="text-5xl font-bold tracking-tight text-balance sm:text-7xl">{hero.title}</h1>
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
				>Tell us about your system</a
			>
			<a
				href="#how"
				class="inline-flex h-11 items-center rounded-full border border-foreground/15 px-6 text-sm font-semibold hover:bg-foreground/5"
				>How we do it</a
			>
		</div>
		<div class="flex flex-col items-center gap-3 pt-14 xl:contents">
			<p class="text-sm font-semibold text-foreground/60 xl:hidden">Sound familiar?</p>
			<ul class="flex flex-wrap justify-center gap-3 xl:contents">
				{#each signs as sign, i (sign)}
					<li class="xl:absolute {SPOTS[i]}">
						<DriftFloat phase={i * 1.2} rise={9} period={4.8 + (i % 2) * 0.7}>
							<span
								use:nudge
								class="inline-block rounded-full bg-background/40 px-4 py-2 text-sm text-foreground/75 ring-1 ring-foreground/10 backdrop-blur-sm"
								>{sign}</span
							>
						</DriftFloat>
					</li>
				{/each}
			</ul>
		</div>
	</Section>

	<Section wide class="pb-28">
		<div
			id="how"
			class="mx-auto flex max-w-2xl scroll-mt-24 flex-col items-center gap-3 pb-12 text-center"
		>
			<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">How we modernize</h2>
			<p class="text-lg leading-relaxed text-balance text-foreground/65">
				No big bang. You see the new system working long before you depend on it.
			</p>
		</div>
		<ol class="mx-auto flex w-full max-w-3xl flex-col gap-5">
			{#each steps as step, i (step.title)}
				<li class={i % 2 ? 'md:ml-24' : 'md:mr-24'}>
					<DriftFloat phase={i * 1.05} rise={6}>
						<GlassCard class="flex-row items-start gap-5 p-5 sm:p-6">
							<span
								class="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary"
								>{i + 1}</span
							>
							<div class="flex flex-col gap-1">
								<h3 class="text-lg font-semibold">{step.title}</h3>
								<p class="text-sm leading-relaxed text-foreground/65">{step.body}</p>
							</div>
						</GlassCard>
					</DriftFloat>
				</li>
			{/each}
		</ol>
	</Section>

	<Section wide class="items-center pb-28">
		<h2 class="pb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl">
			What you end up with
		</h2>
		<div class="grid w-full gap-5 md:grid-cols-3">
			{#each gains as g, i (g.title)}
				<DriftFloat phase={i * -1.3} rise={6}>
					<GlassCard class="h-full gap-2 p-6">
						<h3 class="text-lg font-semibold">{g.title}</h3>
						<p class="text-sm leading-relaxed text-foreground/65">{g.body}</p>
					</GlassCard>
				</DriftFloat>
			{/each}
		</div>
		<p class="pt-8 text-center text-sm text-foreground/60">
			Ready for the next step after that? See <a href="/ai-implementation" class={link}
				>AI Implementation</a
			>.
		</p>
	</Section>

	<Section wide class="pb-28">
		<GlassCard id="pricing" class="scroll-mt-24 gap-8 p-6 sm:p-10">
			<div class="flex flex-col gap-2">
				<h2 class="text-3xl font-bold tracking-tight">{pricing.title}</h2>
				<p class="leading-relaxed text-foreground/65">{pricing.body}</p>
			</div>
			<dl class="grid gap-6 md:grid-cols-2">
				{#each pricing.options as o (o.title)}
					<div
						class="flex flex-col gap-1 rounded-2xl bg-background/30 p-5 ring-1 ring-foreground/10"
					>
						<dt class="text-xl font-bold text-primary">{o.title}</dt>
						<dd class="leading-relaxed text-foreground/70">{o.body}</dd>
					</div>
				{/each}
			</dl>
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
					placeholder="What it does, what it runs on, and what worries you about it."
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
