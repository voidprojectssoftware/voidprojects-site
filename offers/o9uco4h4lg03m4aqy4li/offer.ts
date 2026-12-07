// Sandra Kelly Interior Design (residential interior design, Memphis area): hosting and
// upkeep for the rebuilt site at sandrakellyinteriordesign-website.pages.dev
// (sandrakellyinteriordesign-website issue #11). Facts are from that repo's
// docs/discovery/ at main c52a77c, cited per concern below; the measured figures
// (figures.json) are its seo-audit 2026-12-07 run and its fact recall runs of 2026-12-06
// (her site) and 2026-12-07 (the new one). Nobody at the business has been contacted, and
// she does not know the rebuild exists.
//
// OWNER: THE PRICE BELOW IS A PROPOSAL AWAITING YOUR DECISION, and so is `sent`.
import { defineOffer } from '$lib/offers/offer.js';

// PROPOSED, not decided: the published static-site price, PRICING's "$25/m" row in
// src/lib/content/websites.ts ("for a static site: business or personal pages that don't
// change, with your domain at cost"). The same row offers to match what she pays now;
// what she pays Jimdo is not visible from outside (docs/discovery/atlas/README.md: "its
// Jimdo plan and its domain registration are not visible from outside"), so no match is
// worked out here.
const PLAN_MONTHLY = 2500;

export default defineOffer({
	prospect: 'Sandra Kelly Interior Design', // sandrakellyinteriordesign-website src/config/business.ts `business.name.running`, evidenced
	// OWNER MUST SET `sent` to the day the link goes to Sandra Kelly. This is a placeholder,
	// the day the page was drafted (2026-12-06), chosen so an unchanged deploy expires early
	// (2027-01-05) rather than staying open. Not a real send date. Expiry (sent + 30 days)
	// and the 90-day purge count from it.
	sent: '2026-12-06',
	previewUrl: 'https://sandrakellyinteriordesign-website.pages.dev/',
	// No measured figure is typed in a concern: page.svelte puts the card that measures it
	// (figures.json, keyed by title in MEASURED there) under each one.
	concerns: [
		{
			// docs/discovery/baseline-summary.md, "In short" item 1 and "Speed, on a phone"
			// (the home page's weight and its wait, and "the pages are slow because of what they
			// download, not because of script"); docs/discovery/atlas/observations.md item 18
			// (photographs served far larger than shown).
			title: 'Your home page keeps a phone waiting',
			detail:
				'Your home page sends every photograph at full size before the visitor has scrolled. On a phone away from Wi-Fi, that is a long wait before any of your work appears. Nothing is broken; the pages are slow because of how much they download.',
			impact: 'Someone who finds you on their phone may leave before the first room shows.'
		},
		{
			// docs/discovery/atlas/observations.md item 5 (the number is on the contact page
			// only, as plain text, with no tel: link anywhere) and item 6 (Contact is a child of
			// Client Reactions in the menu); baseline-summary.md, "In short" item 3.
			title: 'Nobody can tap to call you',
			detail:
				'Your phone number is written on your Contact page only, as plain text, and Contact sits inside the Client Reactions menu. A visitor on your home page, on a project or reading your clients’ reactions has no number to tap.',
			impact: 'The moment someone decides to call, they have to go looking for how.'
		},
		{
			// docs/discovery/baseline-summary.md, "In short" item 2: GPTBot, ClaudeBot and CCBot
			// answered HTTP 403 on every page tried while her robots.txt allows all of them
			// (aeo/2026-12-06/geoctl-live.json, checks ACC-002 and ACC-003). GPTBot is OpenAI's
			// crawler and ClaudeBot is Anthropic's, by their own published names.
			title: 'AI assistants are turned away at the door',
			detail:
				'More people now ask an assistant such as ChatGPT or Claude to find a designer near them. The company that hosts your site refuses the crawlers behind both, even though your own settings allow them. It is not something you chose, and nothing you can see says it is happening.',
			impact:
				'An assistant that cannot read your site knows your business only from what other sites say about it.'
		},
		{
			// docs/discovery/atlas/observations.md item 4 and baseline-summary.md, "In short"
			// item 6 (images with an empty alt across the crawl) and item 7 (gallery pictures
			// that are links with no name, axe `link-name`).
			title: 'Your photographs have no words behind them',
			detail:
				'Your portfolio is your site, yet almost none of its photographs carries a description. A description is what Google Images shows its searchers, and what a visitor using a screen reader hears, in place of the picture.',
			impact: 'The work that should bring people to you cannot be found by a picture search.'
		}
	],
	plans: [
		{
			id: 'website',
			label: 'Your new website, hosted and looked after',
			summary: 'Hosting, security and upkeep for the new Sandra Kelly Interior Design website.', // also Stripe Checkout's line description
			// Each from the published terms, src/routes/terms/+page.svelte (/terms), by section
			// anchor: #what-you-get (first three lines), #who-owns-what (domain, files,
			// portfolio), #cancelling-and-refunds (two lines), #late-or-failed-payments and
			// #billing (late fees, renewal reminder). The same nine lines as the Murphy's and
			// Howard's Tinting offers, read against the page again on 2026-12-06.
			features: [
				'No build fee and no minimum term',
				'Hosting, security updates and routine upkeep for as long as you subscribe',
				'Small changes (text, photos, hours, prices) at no extra charge, within reason',
				'Your domain stays yours, and you can move it away from us any time',
				'Monthly: cancel any time, no cancellation fee',
				'Annual: full refund within 15 days of the first payment, less the domain’s registration fee',
				'Your site’s files are yours to take, free, for a year after you leave, to host anywhere',
				'No late fees, and a reminder about 14 days before each annual renewal',
				'In our portfolio only if you say yes'
			],
			// PROPOSED: PLAN_MONTHLY, above. Annual defaults to ANNUAL_MONTHS_CHARGED (10) x
			// monthly, the only annual term the practice has.
			monthly: PLAN_MONTHLY
		}
	],
	// No add-ons: the practice publishes no add-on price, and none is invented here.
	// Figures: figures.json beside this file, computed by figures.mjs from
	// sandrakellyinteriordesign-website's committed runs with that repo's own comparison
	// code, so the page shows what its /site-comparison/ page shows.
	contact: {
		name: 'Sandra J. Kelly', // src/config/business.ts `business.owner.name`, as she signs her message
		phone: '(901) 338-1277', // src/config/contact.ts `contact.phone.listed`: Facebook, Yahoo Local and JustMy Memphis; the website writes 901.338.1277
		note: 'Owner and Chief Designer; the business’s published number, evidenced, not confirmed (nobody there has said anything). Her Facebook page publishes an email address, which is in the client repo (src/config/contact.ts, withheld from the site until open question 5) and is left out of this public repository. The website has a contact form we never submitted. She is active on Facebook (newest post read 2026-11-22). Open questions for her: docs/discovery/open-questions.md and the /questions/ page.'
	}
});
