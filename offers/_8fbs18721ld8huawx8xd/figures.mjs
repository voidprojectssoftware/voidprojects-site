// Writes figures.json beside this file: the current site against the rebuild, worked out
// by tramitesyserviciosaduanales-website's own comparison code from the runs committed in
// that repository, in the words of its own comparison page, in Spanish and in English. The
// offer therefore shows what /site-comparison/ (client ADR 0016) shows, and no figure, label
// or sentence about a measurement is typed here. Model: PR #107's figures.mjs (Integrity).
// Not part of the build: run it again when that repository commits a newer run, then
// `npx prettier --write offers/_8fbs18721ld8huawx8xd/figures.json`.
//
//   node offers/_8fbs18721ld8huawx8xd/figures.mjs <tramitesyserviciosaduanales-website> [commit]
//
// The argument is a checkout or an export of the client repository (for example
// `git archive origin/main | tar -x -C <dir>`); `commit` names what it holds when the
// folder is not a git checkout. Node 22.18 or later, which loads the repository's
// TypeScript modules directly. It reads files only and asks no host for anything: the
// business's live site is never measured again (client AGENTS.md).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [repo, commitArg] = process.argv.slice(2);
if (!repo) {
	console.error('usage: figures.mjs <tramitesyserviciosaduanales-website> [commit]');
	process.exit(1);
}

const PREVIEW = 'https://tramitesyserviciosaduanales-website.pages.dev/'; // `site` in its astro.config.mjs
const COMPARISON = {
	es: new URL('site-comparison/', PREVIEW).href, // '/site-comparison/' in its src/routes.ts
	en: new URL('site-comparison/en/', PREVIEW).href
};

const load = (file) => import(pathToFileURL(join(repo, file)).href);
const commit =
	commitArg ??
	execFileSync('git', ['-C', repo, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();

const lib = await load('src/lib/site-comparison.ts');
const agentsLib = await load('src/lib/agent-readiness.ts');
const findingsLib = await load('src/lib/site-findings.ts');
const { dateOf, figure, siteComparisonCopy } = await load('src/content/site-comparison.ts');

// Every `name` under a docs/discovery folder's dated directories, keyed as the page's
// import.meta.glob keys them, so newestRun strips the same prefix.
function runs(folder, name) {
	const files = {};
	for (const dir of readdirSync(join(repo, folder))) {
		const path = join(folder, dir, name);
		if (existsSync(join(repo, path)))
			files[`../../../${path}`] = readFileSync(join(repo, path), 'utf8');
	}
	return files;
}

// The runs src/components/pages/SiteComparison.astro reads, picked the way it picks them.
const auditRun = lib.newestRun(
	lib.runsWith(runs('docs/discovery/seo-audit', 'result.json'), 'targets', ['live', 'launch']),
	'audit run with both sites',
	lib.takenAt.audit
);
const factRuns = runs('docs/discovery/aeo', 'result.json');
const liveFacts = lib.newestRun(
	lib.runsWith(factRuns, 'sides', ['live']),
	'fact recall run of the live site',
	lib.takenAt.factRecall
);
const launchFacts = lib.newestRun(
	lib.runsWith(factRuns, 'sides', ['launch']),
	'fact recall run of the launch build',
	lib.takenAt.factRecall
);
const geoctlLive = lib.newestRun(
	runs('docs/discovery/aeo', 'geoctl-live.json'),
	'geoctl report of the live site',
	lib.takenAt.geoctl
);
const geoctlLaunch = lib.newestRun(
	runs('docs/discovery/aeo', 'geoctl-launch.json'),
	'geoctl report of the launch build',
	lib.takenAt.geoctl
);

const audit = lib.compareSites(JSON.parse(auditRun.text));
const agents = agentsLib.agentReadiness(
	JSON.parse(liveFacts.text),
	JSON.parse(launchFacts.text),
	JSON.parse(geoctlLive.text),
	JSON.parse(geoctlLaunch.text)
);

// The offer's concerns in offer.ts rest on items of the atlas. The client's own check
// stops here, as it stops the client's build, when the atlas no longer says what its
// comparison page says; the passages are copied out so offer.ts can be read against them.
const OBSERVATIONS = 'docs/discovery/atlas/observations.md';
findingsLib.checkAgainstAtlas(readFileSync(join(repo, OBSERVATIONS), 'utf8'));

// From here on, the page's own frontmatter, line for line where it makes a figure, once
// per language, so each value is the string that language's page prints.
function words(lang) {
	const c = siteComparisonCopy[lang];
	const n = (value, decimals = 0) => figure(lang, value, decimals);
	const goodLine = n(lib.GOOD_LCP_MS / 1000, 1);

	const DECIMALS = { lcpSeconds: 1, cls: 3 };
	const weight = audit.headline.find((h) => h.id === 'kilobytes');
	const timesLess = weight.after > 0 ? Math.round(weight.before / weight.after) : 0;
	const cards = audit.headline.map((h) => {
		const copy = c.glance.cards[h.id];
		const extra =
			h.id === 'lcpSeconds'
				? c.glance.lcpGood(
						goodLine,
						c.pagesOf(audit.lcpGood.before.n, audit.lcpGood.before.of),
						c.pagesOf(audit.lcpGood.after.n, audit.lcpGood.after.of)
					)
				: h.id === 'kilobytes' && timesLess >= 2
					? c.glance.timesLess(timesLess)
					: '';
		return {
			id: h.id,
			title: copy.title,
			before: n(h.before, DECIMALS[h.id]),
			after: n(h.after, DECIMALS[h.id]),
			verdict: h.verdict,
			note: [copy.note, extra].filter(Boolean).join(' ')
		};
	});

	const valueOf = (v) =>
		v.kind === 'pages'
			? c.pagesOf(v.n, v.of)
			: v.kind === 'number'
				? n(v.n)
				: v.kind === 'status'
					? String(v.status)
					: v.found
						? c.yesWith(v.urls)
						: c.no;
	const checks = audit.checks.map((row) => ({
		id: row.id,
		group: row.group,
		title: c.checks[row.id],
		before: valueOf(row.before),
		after: valueOf(row.after),
		verdict: row.verdict
	}));

	const recallShown = (r) =>
		r.found === null
			? r.why === 'absent'
				? c.agents.absent
				: c.agents.notRun
			: c.agents.ofFacts(
					n(r.found, Number.isInteger(r.found) ? 0 : 1),
					n(r.expected),
					n((100 * r.found) / r.expected)
				);
	const share = (r) => (r.found === null ? -1 : Math.round((1000 * r.found) / r.expected));
	const verdictFrom = (before, after) =>
		before === after ? 'same' : after > before ? 'better' : 'worse';
	const channels = ['a', 'b', 'c', 'd'].map((channel) => {
		const t = agents.totals[channel];
		return {
			id: channel,
			...c.agents.channels[channel],
			before: recallShown(t.before),
			after: recallShown(t.after),
			verdict: verdictFrom(share(t.before), share(t.after))
		};
	});

	const geoctl = agents.geoctl;
	const refusedLines = (side) =>
		side.refused.map((r) =>
			c.agents.refused(
				r.bot,
				c.listAnd(r.statuses.map(String)),
				r.pages,
				side.pagesAudited,
				side.bots.length
			)
		);
	// A miss the client's words do not explain stops here, as it stops the client's build.
	const missed = agents.missedInText.after.map((miss) => {
		const why = c.agents.missedWhy[miss.fact];
		if (!why) throw new Error(`the launch build's text misses "${miss.fact}" with no reason`);
		return why;
	});

	const m = audit.method;
	const llm = agents.llm.after;
	return {
		sides: { before: c.before, after: c.after },
		verdict: c.verdict,
		lead: c.lead(audit.pageCount.n, audit.byLanguage.es ?? 0, audit.byLanguage.en ?? 0),
		glance: { lead: c.glance.lead(audit.pageCount.n), cards },
		checks,
		agents: {
			lead: c.agents.lead(agents.facts, agents.pages),
			channels,
			missed: missed.length > 0 ? c.agents.missed(c.listAnd(missed)) : c.agents.missedNone,
			geoctl: {
				title: c.agents.geoctlRow,
				lead: c.agents.geoctlLead(geoctl.before.pagesAudited, geoctl.after.pagesAudited),
				before: c.agents.geoctlScore(n(geoctl.before.overall), n(geoctl.before.max)),
				after: c.agents.geoctlScore(n(geoctl.after.overall), n(geoctl.after.max)),
				verdict: verdictFrom(
					geoctl.before.overall / geoctl.before.max,
					geoctl.after.overall / geoctl.after.max
				)
			},
			refusedBefore: refusedLines(geoctl.before),
			answeredAfter:
				geoctl.after.refused.length === 0
					? [c.agents.allAnswered(geoctl.after.bots.length, geoctl.after.pagesAudited)]
					: refusedLines(geoctl.after),
			caveat: c.agents.crawlerCaveat
		},
		method: [
			c.method.tools({
				lighthouse: m.lighthouseVersion,
				axe: m.axeVersion,
				wcag: `WCAG ${m.wcag.version} ${c.listAnd(m.wcag.levels)}`,
				phone: m.phoneDevice,
				desktop: `${m.desktopViewport.width} x ${m.desktopViewport.height}`
			}),
			c.method.when(dateOf(lang, m.startedAt.before), dateOf(lang, m.startedAt.after), m.commit),
			c.method.runs({
				medianPages: m.beforeMedianPages,
				pages: audit.pageCount.n,
				liveFewest: Math.min(...m.runs.before),
				liveMost: Math.max(...m.runs.before),
				ours: Math.max(...m.runs.after)
			}),
			c.method.budget(audit.desktopPages),
			...(m.afterIsLocal ? [c.method.local] : []),
			...('model' in llm ? [c.method.facts(llm.model, llm.runs)] : []),
			c.method.geoctl(geoctl.after.version, geoctl.before.pagesAudited, geoctl.after.pagesAudited),
			c.method.notMeasured
		]
	};
}

const figures = {
	current: `https://${audit.method.beforeHost}/`,
	preview: PREVIEW,
	comparison: COMPARISON,
	pages: audit.pageCount.n,
	source: {
		commit,
		audit: auditRun.path,
		liveFacts: liveFacts.path,
		launchFacts: launchFacts.path,
		geoctlLive: geoctlLive.path,
		geoctlLaunch: geoctlLaunch.path,
		observations: OBSERVATIONS
	},
	atlas: findingsLib.FINDINGS.map(({ id, item, record, state }) => ({ id, item, record, state })),
	es: words('es'),
	en: words('en')
};

const out = join(dirname(fileURLToPath(import.meta.url)), 'figures.json');
writeFileSync(out, `${JSON.stringify(figures, null, '\t')}\n`);
console.log(`wrote ${out}`);
console.log(
	Object.entries(figures.source)
		.map(([k, v]) => `  ${k} ${v}`)
		.join('\n')
);
