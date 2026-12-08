// Trámites y Servicios Aduanales, S.A. de C.V. (San Salvador): the rebuild of its website,
// hosted and looked after, at tramitesyserviciosaduanales-website.pages.dev. A `_` draft
// (tramitesyserviciosaduanales-website issue #11), never built. The business has seen
// nothing and has never been contacted. Facts are from that repository at main `49e03c6`:
// docs/discovery/atlas/observations.md (read 2026-12-06) and its committed runs of the
// same day, cited per concern below.
//
// The page is in Spanish, to the reader as "usted", because the business reads Spanish
// first. OfferInput holds one language, so the English of every line here is in the pull
// request. No native speaker has reviewed the Spanish.
//
// No measured figure is typed in this file. The numbers a concern rests on are in
// figures.json, written by figures.mjs from the client's runs, and page.svelte shows them
// under the concern they belong to. A count below (eight English pages, a 2 MB
// photograph) is the atlas item's own.
import { defineOffer, type OfferInput } from '$lib/offers/offer.js';

// `sent` is left out on purpose: it is the day the owner sends the link. OfferInput on
// main still requires it, so this folder types itself as OfferInput without `sent` and
// casts once, as PRs #107, #108 and #109 do. When the owner sets `sent`, drop the Omit
// and the cast.
const draft = {
	prospect: 'Trámites y Servicios Aduanales', // client src/config/firm.ts `name`, without the legal suffix; how the name is written is its open question 1
	// sent: not set (see above).
	previewUrl: 'https://tramitesyserviciosaduanales-website.pages.dev', // client astro.config.mjs `site`; production of its Pages project since 2026-12-06 (client #9)
	concerns: [
		{
			// observations.md item 4: "On a phone, the English site has no menu, and its one
			// header button does nothing. All eight English pages show the logo and a button
			// reading "Llamar" (Spanish), whose link is `#`. The menu links are in the HTML but
			// not displayed, and no menu icon is displayed. A phone visitor can change page
			// only from the list at the very bottom." (iPhone 15 profile, all 8 pages.)
			title: 'En un teléfono, las páginas en inglés no tienen menú',
			detail:
				'Las ocho páginas en inglés muestran el logo y un botón que dice «Llamar», en español, cuyo enlace no lleva a ninguna parte. Los enlaces del menú están en la página pero no se muestran, y tampoco hay ícono de menú.',
			impact:
				'Quien abre su sitio en inglés desde un teléfono solo puede cambiar de página con la lista que está al final.'
		},
		{
			// observations.md item 2: "There is no way back from English to Spanish. The flags
			// are in the Spanish header only. No English page links to any Spanish page."
			title: 'Desde el inglés no hay regreso al español',
			detail:
				'Las banderas para cambiar de idioma están solo en el encabezado en español. Ninguna página en inglés enlaza a una página en español.',
			impact:
				'Quien llega a una página en inglés no tiene en ella ningún enlace para verla en español.'
		},
		{
			// observations.md item 5: "The two languages describe different services. Bonded
			// warehouses and diplomatic franchises are offered in Spanish only; free-zone
			// (maquila) service, re-exports and "all borders, air, ocean and internal custom
			// offices" in English only; export advice and transits in Spanish only; and the
			// same line is the medicines authority in Spanish and "Chemicals permits" in
			// English. Only the advisory page matches." The last sentence of the detail is what
			// the preview does (client src/lib/site-findings.ts, `differentServices`, state
			// `partly`; client src/content/site-comparison.ts, its `next`).
			title: 'El español y el inglés anuncian servicios distintos',
			detail:
				'Los depósitos fiscales y las franquicias diplomáticas se ofrecen solo en español. El servicio a zonas francas (maquilas), las reexportaciones y «todas las fronteras» aparecen solo en inglés. La asesoría en exportaciones y los tránsitos, solo en español. Solo la página de asesoría coincide. El sitio nuevo muestra una misma lista en todos los idiomas, la unión de las dos, hasta que usted nos diga cuál es la correcta.',
			impact:
				'Lo que su empresa ofrece depende hoy del idioma en que se lea el sitio, y solo usted puede decir cuál lista es la vigente.'
		},
		{
			// observations.md item 10: "Every inner page downloads a 2 MB photograph to sit
			// behind its title ... on all 15 inner pages, in both languages and on phones."
			// The measured figures (phone performance, seconds to the main content, page
			// weight) are docs/discovery/seo-audit/2026-12-06-comparison/result.json, through
			// figures.json `glance.cards`, shown under this concern by page.svelte.
			title: 'En un teléfono, su sitio tarda en mostrarse y pesa mucho',
			detail:
				'Cada página interior descarga una fotografía de 2 MB para ponerla detrás del título, en los dos idiomas y también en teléfonos. Medimos las mismas páginas de su sitio actual y del nuevo con las mismas herramientas; las cifras están aquí abajo.',
			impact:
				'Lo que pesa una página es lo que espera quien la abre, y lo que consume de su plan de datos.'
		},
		{
			// observations.md item 13: "Nothing tells a search engine or an assistant what this
			// business is. No meta description, no Open Graph tags and no structured data on
			// any of the 17 pages. The home pages' title is the name twice. `/llms.txt` is
			// 404." The counts under this concern are the `described`, `structured` and
			// `shareCard` checks of docs/discovery/seo-audit/2026-12-06-comparison/result.json
			// (docs/discovery/seo-audit/2026-12-06-live/ is its live side), through
			// figures.json `checks`.
			title: 'Nada le dice a un buscador qué es su empresa',
			detail:
				'Ninguna página tiene descripción, etiquetas para compartir ni datos estructurados, que son la ficha de la empresa escrita para Google y otros programas. El título de las dos páginas de inicio es el nombre repetido.',
			impact:
				'Un buscador tiene que deducir del texto qué hace la empresa, dónde está y cómo contactarla.'
		},
		{
			// docs/discovery/aeo/2026-12-06-live/agent-readiness.json, `geoctl.refusal`: "The
			// host answered HTTP 406 to the CCBot User-Agent on all three pages ... Every other
			// simulated crawler (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot,
			// Google-Extended) and the browser got 200", read as "Common Crawl cannot read it";
			// the report is geoctl-live.json beside it. `llmsTxtAudit.why`: "The site has no
			// /llms.txt". The sentence with the counts, the two recall rows and the note that
			// the new site was tried on a local copy are figures.json `agents`, from that
			// folder and docs/discovery/aeo/2026-12-06-launch/, shown under this concern.
			title: 'Su servidor rechaza a un rastreador de IA, y no hay versión para asistentes',
			detail:
				'Una herramienta ajena a nosotros se presentó ante su sitio con los nombres de varios rastreadores de inteligencia artificial. A uno de ellos, CCBot, el rastreador de Common Crawl, su servidor le respondió con un rechazo; los demás recibieron la página. Tampoco existe el archivo llms.txt que leen los asistentes.',
			impact: 'Common Crawl no puede leer su sitio.'
		}
	],
	plans: [
		{
			id: 'website',
			label: 'Su sitio nuevo, alojado y atendido',
			summary:
				'Alojamiento, seguridad y mantenimiento del sitio nuevo de Trámites y Servicios Aduanales.', // also Stripe Checkout's line description
			// Each from the published terms, src/routes/terms/+page.svelte (/terms), by section
			// anchor, the same nine lines as #107, #108 and #109, put into Spanish by us (the
			// terms are published in English only): #what-you-get (first three lines),
			// #who-owns-what (domain, files, portfolio), #cancelling-and-refunds (two lines),
			// #late-or-failed-payments and #billing (late fees, renewal reminder).
			features: [
				'Sin costo de construcción y sin plazo mínimo',
				'Alojamiento, actualizaciones de seguridad y mantenimiento de rutina mientras dure su suscripción',
				'Cambios pequeños (textos, fotos, horarios, precios) sin costo adicional, dentro de lo razonable',
				'Su dominio sigue siendo suyo, y puede trasladarlo cuando quiera',
				'Plan mensual: cancele cuando quiera, sin cargo por cancelación',
				'Plan anual: reembolso completo si cancela dentro de los 15 días siguientes al primer pago, menos el costo de registro del dominio',
				'Los archivos de su sitio son suyos para llevárselos, sin costo, hasta un año después de terminar el servicio, y alojarlos donde quiera',
				'Sin recargos por mora, y un recordatorio unos 14 días antes de cada renovación anual',
				'En nuestro portafolio solo si usted dice que sí'
			],
			// OWNER: price not set. PLACEHOLDER $25/month, as the other drafts carry it: the
			// static tier of PRICING in src/lib/content/websites.ts ("$25/m ... for a static
			// site ... Already paying for a site? We'll match what you pay now"). What the
			// business pays for its site today is not known. No setup fee: the offer model has
			// none and /terms #what-you-get says "no build fee".
			// The owner, 2026-12-07 (preview note): "Don't offer the 2 months free. There is no
			// discount." So the year is twelve times the month, not the default
			// ANNUAL_MONTHS_CHARGED (10), and the plan picker prints no saving. It follows the
			// placeholder: change both amounts together.
			monthly: 2500,
			annual: 12 * 2500
		}
	],
	// No add-ons: which extras to offer, and at what price, is the owner's call (see the PR).
	// Figures: figures.json beside this file, written by figures.mjs with the client's own
	// comparison code from the runs its /site-comparison/ page reads (client main 49e03c6).
	contact: {
		name: 'Trámites y Servicios Aduanales, S.A. de C.V.', // client src/config/firm.ts `name`; no person is named here
		phone: '(503) 2261-0512', // client src/config/contact.ts `phone.display`, the site's own; evidenced, open question 5
		email: 'contacto@tramitesyserviciosaduanales.com', // client src/config/contact.ts `email`, both footers and both contact pages; evidenced
		note: 'Nothing has been confirmed with the business, and it has not been contacted. The business reads Spanish first. The telephone is the one its site publishes; a directory gives the same number ending in 3 (client open question 5). Whether the email is read every day is client open question 9. The site also shows a United States WhatsApp number that nothing explains (open question 6): do not use it before asking. Confirm the right person and the best channel on first contact.'
	}
} satisfies Omit<OfferInput, 'sent'>;

export default defineOffer(draft as OfferInput);
