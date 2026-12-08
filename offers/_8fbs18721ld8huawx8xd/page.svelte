<script lang="ts">
	import './theme.css';
	import { onMount } from 'svelte';
	import { generateMarkSvg } from '$lib/brand/mark.js';
	import { TRAJECTORIES } from '$lib/trajectory/source.js';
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
	import { formatAmount, priceFor, type Concern } from '$lib/offers/offer.js';
	import type { OfferPageProps } from '$lib/offers/page.js';

	let { offer, context }: OfferPageProps = $props();

	// The page is in Spanish (the business reads Spanish first), so it takes the Spanish half
	// of figures.json: the words and figures of the client's own /site-comparison/. The
	// English half is the same rows for the owner. The document's own <html lang> is "en"
	// (scripts/build-offers.mjs), so the wrapper below says "es". The shared blocks keep
	// their English controls ("Monthly", "/month", "Total", the terms line, the QR caption):
	// they take no words for those.
	const L = figures.es;

	// Files from offers/<id>/public/, by path from the page's own URL (a prop), so the
	// offer id is in the HTML but never in the page script or CSS.
	const asset = (path: string) => new URL(path, context.url).pathname;

	// Archivo, Bloque's one face, as the client's system ships it: one variable file
	// (tramitesyserviciosaduanales-website src/design/systems/bloque/fonts/, SIL OFL; the
	// license is beside the file in public/fonts/).
	const FONT_FACES =
		'<style>' +
		`@font-face{font-family:'Archivo';font-weight:100 900;font-style:normal;font-display:swap;src:url(${asset('fonts/archivo-latin-wght-normal.woff2')}) format('woff2')}` +
		'</style>';

	// The Void Projects orbit mark beside our name, as the other offers' headers carry it
	// (offers/xz73y9s3lrvmvai0vxxe/page.svelte): the favicon's fixed seed drawn on the
	// server only, so the trajectory table never ships in the page script and the client
	// reads the server's markup back before hydrating; after mount, a fresh mark from the
	// site's /api/mark.svg, a new one each visit. The mark is brand violet, so it sits on
	// a white tile in the blue bar.
	const FAVICON_SEED = 42;
	const voidMark = import.meta.env.SSR
		? generateMarkSvg(TRAJECTORIES, FAVICON_SEED, __BRAND_PRIMARY__)
		: (document.querySelector('[data-void-mark] svg')?.outerHTML ?? '');
	let markSrc = $state('');
	onMount(() => {
		const seed = Math.floor(Math.random() * 0x7fffffff);
		markSrc = new URL(`/api/mark.svg?seed=${seed}`, context.url).href;
	});

	// svelte-ignore state_referenced_locally
	let selection = $state(initialSelection(offer));

	let plan = $derived(offer.plans[0]);
	let monthly = $derived(priceFor(plan, 'month')?.amount ?? 0);
	let yearly = $derived(priceFor(plan, 'year')?.amount ?? 0);
	const money = (cents: number) => formatAmount(cents, offer.currency);
	const previewHost = $derived(new URL(offer.previewUrl).host);
	const firstName = ENGINEER.name.split(' ')[0];
	const dateEs = (iso: string) =>
		new Intl.DateTimeFormat('es-SV', { dateStyle: 'long', timeZone: 'UTC' }).format(
			new Date(Date.parse(iso))
		);

	// The hero's button jumps to the plan picker, where monthly or annual is chosen first,
	// and moves focus to its heading. Without JavaScript it is a plain anchor link.
	function toPlans(e: MouseEvent) {
		const heading = document.getElementById('offer-plans');
		if (!heading) return;
		e.preventDefault();
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		heading.setAttribute('tabindex', '-1');
		heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
		heading.focus({ preventScroll: true });
	}

	interface Row {
		id: string;
		title: string;
		before: string;
		after: string;
		verdict: string;
		note?: string;
	}
	const cards: Row[] = L.glance.cards;
	const checks: Row[] = L.checks;
	const channels: Row[] = L.agents.channels;
	const geoctl: Row = { id: 'geoctl', ...L.agents.geoctl };
	// figures.json carries each figure as the client's page prints it in its cards, where
	// the unit is in the title only. The unit of a row is fixed by what the row is, so it is
	// named here by row id and shown after both of its values, as the client's page does in
	// its per-page bars ("12.2 s").
	const UNITS: Record<string, string> = { lcpSeconds: 's', blockingMs: 'ms', kilobytes: 'KB' };
	const unitOf = (row: Row) => UNITS[row.id] ?? '';
	const pick = (list: Row[], ids: string[]) =>
		ids.map((id) => list.find((row) => row.id === id)).filter((row): row is Row => !!row);

	// A concern is shown before it is told. Under each, by its place in offer.ts: captures
	// of the same page on the two sites (the current site's are the client repository's
	// committed atlas screens of 2026-12-06, docs/discovery/atlas/screens/; the new site's
	// were taken at the same sizes), and bars drawn from the rows of figures.json the
	// concern rests on. A concern not named here rests on the atlas alone.
	interface Shot {
		file: string;
		alt: string;
		width: number;
		height: number;
	}
	interface Evidence {
		shots?: { kind: 'phone' | 'desktop'; what: string; before: Shot; after: Shot };
		rows: Row[];
		lines: string[];
		fine: string[];
	}
	const PHONE = { width: 393, height: 659 };
	const DESKTOP = { width: 960, height: 600 };
	const EVIDENCE: Record<number, Evidence> = {
		0: {
			shots: {
				kind: 'phone',
				what: 'La página de inicio en inglés, en un teléfono.',
				before: {
					file: 'shots/actual-en-telefono.webp',
					alt: 'Su sitio actual en inglés en un teléfono: arriba solo están el logo y un botón que dice «Llamar». No hay menú.',
					...PHONE
				},
				after: {
					file: 'shots/nuevo-en-telefono.webp',
					alt: 'El sitio nuevo en inglés en un teléfono: arriba están el teléfono de la empresa y un menú a la vista con cuatro enlaces: Services, First import, About y Contact.',
					...PHONE
				}
			},
			rows: [],
			lines: [],
			fine: []
		},
		1: {
			shots: {
				kind: 'desktop',
				what: 'La página de inicio en inglés, en una computadora.',
				before: {
					file: 'shots/actual-en-computadora.webp',
					alt: 'Su sitio actual en inglés en una computadora: el encabezado tiene el logo y un menú que apenas se ve. No hay banderas ni enlace al español.',
					...DESKTOP
				},
				after: {
					file: 'shots/nuevo-en-computadora.webp',
					alt: 'El sitio nuevo en inglés en una computadora: arriba a la izquierda están los enlaces Español, English y 中文, y debajo el menú.',
					...DESKTOP
				}
			},
			rows: [],
			lines: [],
			fine: []
		},
		3: {
			rows: pick(cards, ['lcpSeconds', 'kilobytes', 'performance']),
			lines: [],
			fine: [L.glance.lead]
		},
		4: { rows: pick(checks, ['described', 'structured', 'shareCard']), lines: [], fine: [] },
		5: {
			rows: pick(channels, ['a', 'c']),
			lines: [...L.agents.refusedBefore, ...L.agents.answeredAfter],
			fine: [L.agents.caveat]
		}
	};

	// How long each bar of a row is, from the row's own two strings as figures.json prints
	// them ("12.2", "3,083", "146 de 226 (65 %)", "No existe"): a count "n de m" fills n/m of
	// the track, any other figure is drawn against the larger of the two, and words that
	// are no figure draw an empty track. Nothing here is a number typed by us.
	const numberIn = (text: string) => Number(text.replace(/,/g, ''));
	const share = (text: string) => {
		const m = /^([\d.,]+) de ([\d.,]+)/.exec(text);
		return m ? numberIn(m[1]) / numberIn(m[2]) : undefined;
	};
	function fills(row: Row): { before: number; after: number } {
		const counts = [share(row.before), share(row.after)];
		const plain = [numberIn(row.before), numberIn(row.after)].map((n) => (isFinite(n) ? n : 0));
		const top = Math.max(...plain, 1);
		const [before, after] = counts.map((c, i) =>
			counts.some((x) => x !== undefined) ? (c ?? 0) : plain[i] / top
		);
		return { before: 100 * before, after: 100 * after };
	}
	// The glance figures by what they measure, each family under a line on why it matters to
	// the business. Those lines are ours, not the client page's: they state no figure, cite
	// no study and promise no result. The search family also takes the three search checks
	// its concern rests on.
	const GROUPS: { id: string; title: string; why: string; rows: Row[] }[] = [
		{
			id: 'velocidad',
			title: 'Velocidad en un teléfono',
			why: 'Hasta que la página aparece, quien la abrió desde su teléfono no ve sus servicios ni su número. Cuanto más dura esa espera, más fácil es que la cierre y pruebe con otro agente aduanal.',
			rows: pick(cards, ['performance', 'lcpSeconds', 'blockingMs', 'cls'])
		},
		{
			id: 'peso',
			title: 'Peso de cada página',
			why: 'Una página pesada tarda más con mala señal y gasta más del plan de datos de quien la abre. Quien consulta su sitio desde fuera de una oficina depende de la señal de su teléfono.',
			rows: pick(cards, ['kilobytes', 'requests'])
		},
		{
			id: 'buscadores',
			title: 'Buscadores',
			why: 'Un buscador muestra lo que entiende de una página. Si su sitio no le dice qué hace la empresa, dónde está y cómo contactarla, el buscador tiene que deducirlo, y quien busca un agente aduanal puede encontrar primero a otro que sí lo dice. Estas cifras miden lo básico, no la posición en Google.',
			rows: [...pick(cards, ['seo']), ...pick(checks, ['described', 'structured', 'shareCard'])]
		},
		{
			id: 'accesibilidad',
			title: 'Accesibilidad y buenas prácticas',
			why: 'Un sitio que se puede leer y recorrer bien sirve a más personas, entre ellas quien usa un lector de pantalla o navega con el teclado. Las buenas prácticas miden el cuidado técnico: seguridad, errores e imágenes bien servidas. Las dos cosas son parte de la impresión que deja su empresa antes de la primera llamada.',
			rows: pick(cards, ['accessibility', 'bestPractices'])
		}
	];
	const evidenceFor = (concern: Concern) => EVIDENCE[offer.concerns.indexOf(concern)];

	const QR_INK = '#003897'; // the logo's blue, 10.5:1 on white, so phones read it
</script>

{#snippet value(row: Row, shown: string)}
	<span>{shown}</span>{#if unitOf(row)}<span class="unit">{unitOf(row)}</span>{/if}
{/snippet}

{#snippet pair(row: Row)}
	<dl class="pair">
		<div class="side">
			<dt>{L.sides.before}</dt>
			<dd class="val" class:long={row.before.length > 6}>{@render value(row, row.before)}</dd>
		</div>
		<div class="side new">
			<dt>{L.sides.after}</dt>
			<dd class="val" class:long={row.after.length > 6}>{@render value(row, row.after)}</dd>
		</div>
	</dl>
{/snippet}

{#snippet shot(side: string, image: Shot)}
	<figure>
		<img
			src={asset(image.file)}
			alt={image.alt}
			width={image.width}
			height={image.height}
			loading="lazy"
			decoding="async"
		/>
		<figcaption>{side}</figcaption>
	</figure>
{/snippet}

{#snippet bars(row: Row)}
	{@const fill = fills(row)}
	<div class="bars">
		<p class="mini-title">{row.title}</p>
		<dl>
			<dt>{L.sides.before}</dt>
			<dd>
				<span class="track" aria-hidden="true"><span style:width="{fill.before}%"></span></span>
				<span class="figure">{@render value(row, row.before)}</span>
			</dd>
			<dt>{L.sides.after}</dt>
			<dd class="new">
				<span class="track" aria-hidden="true"><span style:width="{fill.after}%"></span></span>
				<span class="figure">{@render value(row, row.after)}</span>
			</dd>
		</dl>
	</div>
{/snippet}

{#snippet evidence(concern: Concern)}
	{@const found = evidenceFor(concern)}
	{#if found}
		<div class="evidence">
			{#if found.shots}
				<div class="shots {found.shots.kind}">
					{@render shot(L.sides.before, found.shots.before)}
					{@render shot(L.sides.after, found.shots.after)}
				</div>
				<p class="fine">{found.shots.what}</p>
			{/if}
			{#each found.rows as row (row.id)}{@render bars(row)}{/each}
			{#each found.lines as line (line)}<p>{line}</p>{/each}
			{#each found.fine as line (line)}<p class="fine">{line}</p>{/each}
		</div>
	{/if}
{/snippet}

{#snippet expired()}
	<section class="mx-auto max-w-3xl px-4 py-12 sm:px-8" aria-labelledby="offer-expired">
		<h1 id="offer-expired" class="text-4xl">Esta propuesta venció</h1>
		<p class="mt-4">
			La propuesta para {offer.prospect} estuvo vigente hasta el {dateEs(offer.expires)}. Si todavía
			le interesa el sitio, <a href="mailto:{ENGINEER.email}">escríbanos</a> y preparamos una nueva.
		</p>
	</section>
{/snippet}

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html FONT_FACES}
	<title>Su sitio web nuevo, {offer.prospect} | Void Projects</title>
</svelte:head>

<div lang="es">
	<header class="top">
		<div class="mx-auto max-w-5xl px-4 sm:px-8">
			<p class="name">{offer.prospect}</p>
			<p class="byline">
				Una propuesta de
				<span class="void">
					<span class="mark" data-void-mark aria-hidden="true">
						{#if markSrc}
							<!-- Where the endpoint does not answer (the local preview), back to the fixed mark. -->
							<img src={markSrc} alt="" width="28" height="28" onerror={() => (markSrc = '')} />
						{:else}
							<!-- eslint-disable-next-line svelte/no-at-html-tags -->
							{@html voidMark}
						{/if}
					</span>
					<strong>Void Projects</strong>
				</span>
			</p>
		</div>
	</header>

	<OfferGate {offer} builtAt={context.builtAt} {expired}>
		<section class="hero" aria-labelledby="offer-title">
			<div class="mx-auto grid max-w-5xl gap-5 px-4 pt-4 pb-12 sm:px-8 sm:pb-16">
				<h1 id="offer-title">Su sitio web, construido de nuevo</h1>
				<p class="max-w-2xl text-lg">
					Construimos una versión nueva de su sitio, con las mismas páginas en español y en inglés.
					Está publicada como vista previa, para que la vea en su teléfono antes de decidir nada. Si
					le conviene, nosotros la alojamos, la mantenemos segura y al día, y hacemos sus cambios.
				</p>
				<p class="max-w-2xl">
					Lo que el sitio nuevo dice de su empresa se tomó de su sitio actual. Nadie de su empresa
					lo ha confirmado todavía, y el sitio nuevo no aparece en buscadores hasta que usted lo
					apruebe.
				</p>
				<p class="links">
					<a class="strong" href={offer.previewUrl} rel="noreferrer"
						>Vea su sitio nuevo en {previewHost}</a
					>
					<a href={figures.comparison.es} rel="noreferrer">Su sitio actual y el nuevo, comparados</a
					>
					<a href={figures.comparison.en} rel="noreferrer" lang="en" hreflang="en"
						>The comparison in English</a
					>
				</p>
				<!-- OWNER: the price is offer.ts's placeholder. The tier is the one it is taken from,
				     "Static website" in PRICING (src/lib/content/websites.ts). "Sin costo de construcción" and "sin
				     plazo mínimo": /terms #what-you-get. -->
				<p class="price">
					<span class="tier">Para nuestro plan de sitio web estático:</span>
					<strong>{money(monthly)}</strong> al mes, o {money(yearly)} al año. Sin costo de construcción.
					Sin plazo mínimo.
				</p>
				<p class="cta">
					<a class="accept" href="#offer-plans" onclick={toPlans}>Aceptar la propuesta</a>
					<a href="mailto:{ENGINEER.email}">¿Preguntas? Escriba a {firstName}</a>
				</p>
			</div>
		</section>
		<div class="band" aria-hidden="true"></div>

		<main class="mx-auto grid max-w-5xl grid-cols-1 gap-16 px-4 py-12 sm:px-8 sm:py-16">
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
					<h2 id="offer-engineer" class="engineer-name">{ENGINEER.name}, su ingeniero</h2>
					<p>
						{firstName} construyó su sitio nuevo y es su contacto para lo que necesite. Cuando usted nos
						escribe, le responde una persona.
					</p>
					<p><a href="mailto:{ENGINEER.email}">{ENGINEER.email}</a></p>
				</div>
			</section>

			<section class="grid gap-6" aria-labelledby="offer-figures">
				<div class="grid gap-2">
					<h2 id="offer-figures">Su sitio actual y el nuevo, medidos de la misma manera</h2>
					<p class="max-w-3xl">{L.lead}</p>
					<p class="max-w-3xl">{L.glance.lead}</p>
				</div>
				{#each GROUPS as group (group.id)}
					<div class="grid gap-3">
						<h3 class="group-title">{group.title}</h3>
						<p class="max-w-3xl">{group.why}</p>
						<ul class="cards">
							{#each group.rows as card (card.id)}
								<li class="card">
									<h4>{card.title}</h4>
									{@render pair(card)}
									<p class="verdict">
										{L.verdict[card.verdict as keyof typeof L.verdict]}
									</p>
									{#if card.note}<p class="fine">{card.note}</p>{/if}
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</section>

			<section class="grid gap-6" aria-labelledby="offer-agents">
				<div class="grid gap-2">
					<h2 id="offer-agents">Lo que puede leer un asistente de inteligencia artificial</h2>
					<p class="max-w-3xl">{L.agents.lead}</p>
				</div>
				<ul class="cards">
					{#each channels as row (row.id)}
						<li class="card">
							<h4>{row.title}</h4>
							{@render pair(row)}
							<p class="fine">{row.note}</p>
						</li>
					{/each}
					<li class="card">
						<h4>{geoctl.title}</h4>
						{@render pair(geoctl)}
						<p class="fine">{L.agents.geoctl.lead}</p>
					</li>
				</ul>
				<p class="max-w-3xl">{L.agents.missed}</p>
			</section>

			<ConcernsList
				concerns={offer.concerns}
				title="Lo que encontramos en su sitio actual"
				extra={evidence}
			/>

			<!-- Closed until asked for: the method is for the reader who wants to check us. -->
			<section aria-labelledby="offer-method">
				<details class="more">
					<summary>
						<h2 id="offer-method">Cómo se midió</h2>
						<span>Las herramientas, las fechas y lo que no se midió</span>
					</summary>
					<div class="grid gap-3">
						<ul class="plain small">
							{#each L.method as line (line)}<li>{line}</li>{/each}
						</ul>
						<p>
							<a class="strong" href={figures.comparison.es} rel="noreferrer"
								>Todas las cifras, página por página, en la comparación completa</a
							>
						</p>
					</div>
				</details>
			</section>

			<section class="grid gap-8" aria-label="Aceptar la propuesta">
				<PlanPicker
					{offer}
					bind:selection
					title="Mensual, o un año por adelantado"
					renewalNote={false}
				/>
				<div class="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
					<SignUpButton offerId={offer.id} {selection} endpoint={context.checkoutEndpoint}
						>Aceptar la propuesta</SignUpButton
					>
					<QrCode
						qr={context.qr}
						url={context.url}
						title="Acepte desde su teléfono"
						fg={QR_INK}
						bg="#fff"
					/>
				</div>
				<!-- /terms #billing and #cancelling-and-refunds, put into Spanish by us. -->
				<p class="renewal">
					Su plan se renueva automáticamente cada mes, o cada año en el plan anual, hasta que usted
					lo cancele. Puede cancelar cuando quiera desde su página de facturación. Su sitio sigue en
					línea hasta el final del periodo que haya pagado, y le enviamos un recordatorio por correo
					antes de cada renovación anual. Los términos del servicio están publicados en inglés.
				</p>
			</section>

			<footer class="foot">
				<p>Propuesta vigente hasta el {dateEs(offer.expires)}.</p>
				<!-- The standard footer badge, as docs/websites/how-to/add-the-footer-badge.md gives it. -->
				<a
					href="https://voidprojects.ai/websites"
					style="display:inline-flex;align-items:center;gap:6px"
				>
					<img src="https://voidprojects.ai/api/mark.svg" width="20" height="20" alt="" />
					<span>Hecho por <strong>Void Projects</strong></span>
				</a>
			</footer>
		</main>
	</OfferGate>
</div>

<style>
	/* The logo, unfolded: a blue block with the name in heavy white letters, the light blue
	   band under it as in the mark, then white. White on blue is 10.5:1. */
	.top,
	.hero {
		background: var(--tsa-blue);
		color: var(--tsa-white);
	}
	.top {
		padding: 1.5rem 0 0.5rem;
	}
	.name {
		margin: 0;
		font-size: clamp(1.25rem, 1rem + 1.2vw, 1.75rem);
		font-weight: 800;
		letter-spacing: -0.01em;
		line-height: 1.1;
	}
	.byline {
		margin: 0.25rem 0 0;
		color: var(--tsa-light);
	}
	.void {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--tsa-white);
		vertical-align: middle;
	}
	.mark {
		display: block;
		width: 2rem;
		height: 2rem;
		padding: 0.125rem;
		background: var(--tsa-white);
	}
	.mark :global(svg),
	.mark img {
		display: block;
		width: 100%;
		height: 100%;
	}
	.band {
		height: 1.25rem;
		background: var(--tsa-light);
	}
	h1 {
		margin: 0;
		max-width: 16ch;
		font-size: clamp(2.35rem, 1.2rem + 5.6vw, 5rem);
		line-height: 0.98;
	}
	.hero p {
		margin: 0;
	}
	.hero a {
		color: var(--tsa-white);
	}
	.hero a:focus-visible {
		outline: 2px solid var(--tsa-white);
		outline-offset: 3px;
	}
	a:focus-visible {
		outline: 2px solid var(--tsa-blue);
		outline-offset: 3px;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
	}
	.strong {
		font-weight: 700;
		font-size: 1.125rem;
	}
	.price {
		font-size: 1.125rem;
	}
	.tier {
		display: block;
		font-weight: 700;
	}
	.price strong {
		font-size: 2.75rem;
		font-weight: 800;
		letter-spacing: -0.025em;
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
	}
	.hero .accept {
		display: inline-flex;
		align-items: center;
		min-height: 3rem;
		padding: 0 1.75rem;
		background: var(--tsa-white);
		color: var(--tsa-blue);
		font-weight: 800;
		text-decoration: none;
	}
	.engineer {
		display: flex;
		align-items: flex-start;
		gap: 1.25rem;
		padding: 1.25rem 1.5rem;
		background: var(--tsa-light);
	}
	.engineer p {
		margin: 0;
	}
	.face {
		flex: none;
		width: 4.5rem;
		height: 4.5rem;
		object-fit: cover;
	}
	.engineer-name {
		margin: 0;
		font-size: 1.5rem;
	}
	section p {
		margin: 0;
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.card {
		display: grid;
		align-content: start;
		gap: 0.75rem;
		padding: 1.125rem 1.25rem;
		border: 2px solid var(--tsa-blue);
	}
	.card h4 {
		margin: 0;
		font-size: 1.125rem;
		font-weight: 700;
		letter-spacing: 0;
		line-height: 1.25;
	}
	.pair {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 0.5rem;
		margin: 0;
	}
	.side {
		display: grid;
		align-content: start;
		gap: 0.25rem;
		padding: 0.5rem 0.625rem;
	}
	/* The new site's figure sits on the logo's light blue, the pair the logo sets itself. */
	.side.new {
		background: var(--tsa-light);
	}
	.side dt {
		font-size: 0.9375rem;
		font-weight: 700;
	}
	.val {
		margin: 0;
		font-size: 2.25rem;
		font-weight: 800;
		letter-spacing: -0.01em;
		line-height: 1.05;
		font-variant-numeric: tabular-nums;
		/* A figure and its unit: side by side, the unit under the figure where the card is
		   too narrow for both. */
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 0.2em;
	}
	.unit {
		font-size: 0.6em;
		letter-spacing: 0;
	}
	/* "146 de 226 (65 %)" is a phrase, not a figure: smaller, and free to wrap. */
	.val.long {
		font-size: 1.125rem;
		line-height: 1.25;
	}
	.verdict {
		font-weight: 700;
	}
	.fine {
		font-size: 0.9375rem;
	}
	.group-title {
		margin: 0.5rem 0 0;
		font-size: 1.5rem;
	}
	.plain {
		display: grid;
		gap: 0.5rem;
		max-width: 48rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.plain.small {
		font-size: 0.9375rem;
	}
	.evidence {
		display: grid;
		gap: 0.75rem;
		margin-top: 0.75rem;
	}
	.evidence p {
		margin: 0;
	}
	.mini-title {
		font-weight: 700;
		line-height: 1.25;
	}
	.shots {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 0.75rem;
	}
	.shots.phone {
		max-width: 34rem;
	}
	@media (max-width: 40rem) {
		.shots.desktop {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	figure {
		display: grid;
		align-content: start;
		gap: 0.375rem;
		margin: 0;
	}
	figure img {
		display: block;
		width: 100%;
		height: auto;
		border: 2px solid var(--tsa-blue);
	}
	figcaption {
		font-weight: 700;
	}
	.bars {
		display: grid;
		gap: 0.375rem;
		max-width: 40rem;
	}
	.bars dl {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: 0.375rem 0.75rem;
		margin: 0;
	}
	.bars dt {
		font-size: 0.9375rem;
		font-weight: 700;
	}
	.bars dd {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 10.5rem;
		align-items: center;
		gap: 0.125rem 0.75rem;
		margin: 0;
	}
	@media (max-width: 40rem) {
		.bars dd {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	/* The current site's bar is the logo's blue, the new site's its light blue, as the
	   cards above set the two sides. */
	.track {
		display: block;
		height: 1.25rem;
		border: 2px solid var(--tsa-blue);
	}
	.track span {
		display: block;
		height: 100%;
		background: var(--tsa-blue);
	}
	.new .track span {
		background: var(--tsa-light);
	}
	.figure .unit {
		font-size: 0.85em;
	}
	.figure {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 0.2em;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}
	.more {
		border: 2px solid var(--tsa-blue);
	}
	.more summary {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 0.25rem 1rem;
		padding: 1rem 1.25rem;
		cursor: pointer;
		list-style: none;
	}
	.more summary:focus-visible {
		outline: 2px solid var(--tsa-blue);
		outline-offset: 3px;
	}
	.more summary::-webkit-details-marker {
		display: none;
	}
	.more summary h2 {
		margin: 0;
		font-size: 1.5rem;
	}
	.more summary span {
		grid-column: 1;
	}
	.more summary::after {
		content: '+';
		grid-area: 1 / 2 / span 2;
		font-size: 2rem;
		font-weight: 800;
		line-height: 1;
	}
	.more[open] summary::after {
		content: '\2212';
	}
	.more > div {
		padding: 0 1.25rem 1.25rem;
	}
	.renewal {
		max-width: 44rem;
		font-size: 0.9375rem;
	}
	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-top: 1.5rem;
		border-top: 2px solid var(--tsa-blue);
		font-size: 0.9375rem;
	}
	.foot p {
		margin: 0;
	}
</style>
