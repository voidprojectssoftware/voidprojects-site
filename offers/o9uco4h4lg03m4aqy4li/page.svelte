<script lang="ts">
	import './theme.css';
	import { ENGINEER } from '$lib/content/websites.js';
	import figures from './figures.json';
	import {
		ConcernsList,
		OfferGate,
		PlanPicker,
		QrCode,
		SignUpButton,
		initialSelection
	} from '$lib/offers/blocks/index.js';
	import { formatAmount, formatDate, priceFor } from '$lib/offers/offer.js';
	import type { OfferPageProps } from '$lib/offers/page.js';

	let { offer, context }: OfferPageProps = $props();

	// Files from offers/<id>/public/, by path from the page's own URL (a prop), so the
	// offer id is in the HTML but never in the page script or CSS.
	const asset = (path: string) => new URL(path, context.url).pathname;

	// Playfair Display, the Cream and Brass system's display face, as that system ships it
	// (sandrakellyinteriordesign-website src/assets/fonts/, SIL OFL; the licence is beside
	// the file in public/fonts/).
	const FONT_FACES = `<style>@font-face{font-family:'Playfair Display';font-weight:400 900;font-style:normal;font-display:swap;src:url(${asset('fonts/playfair-display-latin-wght-normal.woff2')}) format('woff2')}</style>`;

	// svelte-ignore state_referenced_locally
	let selection = $state(initialSelection(offer));

	let plan = $derived(offer.plans[0]);
	let monthly = $derived(priceFor(plan, 'month')?.amount ?? 0);
	let yearly = $derived(priceFor(plan, 'year')?.amount ?? 0);
	const money = (cents: number) => formatAmount(cents, offer.currency);
	const previewHost = $derived(new URL(offer.previewUrl).host);
	const firstName = ENGINEER.name.split(' ')[0];

	// The hero's "Accept offer" jumps to the plan picker, where monthly or annual is chosen
	// first, and moves focus to its heading. Without JavaScript it is a plain anchor link.
	function toPlans(e: MouseEvent) {
		const heading = document.getElementById('offer-plans');
		if (!heading) return;
		e.preventDefault();
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		heading.setAttribute('tabindex', '-1');
		heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
		heading.focus({ preventScroll: true });
	}

	// The cards of figures.json that measure each concern, by the concern's title in
	// offer.ts (this page must not import that file, which holds `contact`). figures.mjs
	// computes every card with the client repository's own comparison code and words.
	type CardKey = keyof typeof figures.glance.cards;
	const MEASURED: Record<string, CardKey[]> = {
		'Your home page keeps a phone waiting': ['weight', 'lcp'],
		'Nobody can tap to call you': ['call'],
		'AI assistants are turned away at the door': ['assistants', 'facts'],
		'Your photographs have no words behind them': ['photographs']
	};
	const measuredFor = (title: string) =>
		(MEASURED[title] ?? []).map((k) => figures.glance.cards[k]);

	const QR_INK = '#35302c'; // the system's ink, dark on white so phones read it
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html FONT_FACES}
	<title>Website proposal for {offer.prospect} | Void Projects</title>
</svelte:head>

<header class="masthead">
	<p class="name">{offer.prospect}</p>
	<p class="from">A proposal from Void Projects</p>
</header>

<main class="mx-auto grid max-w-4xl grid-cols-1 gap-16 px-4 pt-10 pb-12 sm:px-8 sm:py-16">
	<OfferGate {offer} builtAt={context.builtAt}>
		<section class="grid gap-5" aria-labelledby="offer-title">
			<h1 id="offer-title" class="text-[2.25rem] sm:text-6xl">
				A new website, built around your work
			</h1>
			<p class="max-w-2xl text-lg">
				Your photographs and your {figures.projects} named projects are the strength of your website.
				We have built a new one around them. It is live as a preview now, so you can see it before you
				decide anything, and nothing on your current site changes until you say so.
			</p>
			<p class="max-w-2xl text-(--offer-muted)">
				We would host it, keep it secure and up to date, and make your changes. Below is what we
				measured on your site today, and what the plan includes.
			</p>
			<p class="links">
				<a class="strong" href={offer.previewUrl} rel="noreferrer"
					>See your new site at {previewHost}</a
				>
				<a href={figures.comparison} rel="noreferrer">Your site today and the new one, measured</a>
			</p>
			<!-- The price is offer.ts's. "No build fee" and "no contract": /terms #what-you-get
			     ("no build fee and no minimum term"). -->
			<p class="price">
				<strong>{money(monthly)}</strong> a month, or {money(yearly)} a year. No build fee. No contract.
			</p>
			<p class="cta">
				<a class="accept" href="#offer-plans" onclick={toPlans}>Accept offer</a>
				<a href="mailto:{ENGINEER.email}">Questions? Email {firstName}</a>
			</p>
		</section>

		<section class="engineer" aria-labelledby="offer-engineer">
			<img
				class="face"
				src={asset('engineer.webp')}
				alt={ENGINEER.name}
				width="96"
				height="96"
				decoding="async"
			/>
			<div class="grid gap-1">
				<p class="label">Your engineer</p>
				<h2 id="offer-engineer" class="engineer-name">{ENGINEER.name}</h2>
				<p>
					{firstName} built your new site and is your contact for anything you need. When you write to
					us, a person answers.
				</p>
				<p class="text-sm"><a href="mailto:{ENGINEER.email}">{ENGINEER.email}</a></p>
			</div>
		</section>

		<div class="grid gap-5">
			<ConcernsList concerns={offer.concerns} title="What we found on your site today">
				{#snippet extra(concern)}
					<ul class="cards">
						{#each measuredFor(concern.title) as card (card.title)}
							<li class="card">
								<p class="card-title">{card.title}</p>
								<dl class="pair">
									<div class="side">
										<dt>{figures.sides.before}</dt>
										<dd class="val">{card.before}</dd>
									</div>
									<div class="side">
										<dt>{figures.sides.after}</dt>
										<dd class="val after">{card.after}</dd>
									</div>
								</dl>
								<p class="fine">{card.note}</p>
							</li>
						{/each}
					</ul>
				{/snippet}
			</ConcernsList>
			<p class="fine max-w-2xl">
				Both sites were measured with the same tools and the same settings: yours on
				{figures.measured.before}, the new one on {figures.measured.after}. The full comparison has
				every figure page by page, including a section headed “{figures.honest.heading}”.
			</p>
			<p>
				<a class="strong" href={figures.comparison} rel="noreferrer">Read the full comparison</a>
			</p>
		</div>

		<section class="grid gap-8" aria-label="Accept the offer">
			<PlanPicker {offer} bind:selection title="Monthly or a year ahead" renewalNote={false} />
			<div class="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
				<SignUpButton offerId={offer.id} {selection} endpoint={context.checkoutEndpoint}
					>Accept offer</SignUpButton
				>
				<QrCode
					qr={context.qr}
					url={context.url}
					title="Accept on your phone"
					fg={QR_INK}
					bg="#fff"
				/>
			</div>
			<!-- /terms #billing and #cancelling-and-refunds. -->
			<p class="renewal">
				Your plan renews automatically each month, or each year on the annual plan, until you
				cancel. Cancel any time from your billing page. Your site stays up until the end of the
				period you paid for, and we email you a reminder before each annual renewal.
			</p>
		</section>
	</OfferGate>

	<footer
		class="flex flex-wrap items-center justify-between gap-3 border-t border-(--offer-border) pt-6 text-sm text-(--offer-muted)"
	>
		<p>Offer open through {formatDate(offer.expires)}.</p>
		<!-- The standard footer badge, as docs/websites/how-to/add-the-footer-badge.md gives it. -->
		<a
			href="https://voidprojects.ai/websites"
			style="display:inline-flex;align-items:center;gap:6px"
		>
			<img src="https://voidprojects.ai/api/mark.svg" width="20" height="20" alt="" />
			<span>Made by <strong>Void Projects</strong></span>
		</a>
	</footer>
</main>

<style>
	/* Her 2026 graphics: her name in wide-spaced capitals, centered, over one brass rule
	   (Cream and Brass, fonts.name and the rule). */
	.masthead {
		padding: 2rem 1rem 0;
		text-align: center;
	}
	.name {
		margin: 0;
		font-family: var(--sk-display);
		font-size: clamp(0.9375rem, 0.7rem + 1.2vw, 1.25rem);
		text-transform: uppercase;
		letter-spacing: 0.3em;
		margin-right: -0.3em; /* the last letter's tracking, so the line centers on its letters */
	}
	.from {
		margin: 0.9rem auto 0;
		padding-top: 0.9rem;
		max-width: 16rem;
		border-top: 1px solid var(--sk-brass);
		font-size: 0.9375rem;
		color: var(--offer-muted);
	}
	h1 {
		margin: 0;
	}
	p {
		margin: 0;
	}
	a {
		color: var(--sk-ink);
		text-decoration-line: underline;
		text-underline-offset: 0.18em;
		text-decoration-color: var(--sk-brass);
	}
	a:focus-visible {
		outline: 2px solid var(--sk-ink);
		outline-offset: 2px;
	}
	.strong {
		font-weight: 700;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
	}
	.links a,
	.cta a {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
	}
	.price {
		font-size: 1.125rem;
	}
	.price strong {
		font-family: var(--sk-display);
		font-size: 2.25rem;
		font-weight: 400;
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
	}
	.cta .accept {
		padding: 0 1.6em;
		background: var(--sk-ink);
		color: var(--sk-ground);
		font-size: 1.0625rem;
		text-decoration: none;
	}
	.engineer {
		display: flex;
		align-items: flex-start;
		gap: 1.25rem;
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--offer-border);
		background: var(--offer-surface);
	}
	.face {
		flex: none;
		width: 4.5rem;
		height: 4.5rem;
		border-radius: 999px;
		object-fit: cover;
	}
	.label {
		font-size: 0.9375rem;
		color: var(--offer-muted);
	}
	.engineer-name {
		margin: 0;
		font-size: 1.75rem;
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 0.75rem;
		margin: 1rem 0 0.25rem;
		padding: 0;
		list-style: none;
	}
	.card {
		display: grid;
		align-content: start;
		gap: 0.75rem;
		padding: 1rem 1.125rem;
		border-top: 1px solid var(--sk-brass);
		background: var(--sk-raised);
		color: var(--offer-fg);
	}
	.card-title {
		font-weight: 700;
		line-height: 1.3;
	}
	.pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
		margin: 0;
	}
	.side {
		display: grid;
		align-content: start;
		gap: 0.25rem;
	}
	.side dt {
		font-size: 0.8125rem;
		color: var(--offer-muted);
	}
	.val {
		margin: 0;
		font-family: var(--sk-display);
		font-size: 1.625rem;
		line-height: 1.1;
		font-variant-numeric: lining-nums tabular-nums;
		color: var(--offer-muted);
	}
	.val.after {
		color: var(--sk-ink);
	}
	.fine {
		font-size: 0.875rem;
		color: var(--offer-muted);
	}
	.renewal {
		max-width: 42rem;
		font-size: 0.9375rem;
		color: var(--offer-muted);
	}
</style>
