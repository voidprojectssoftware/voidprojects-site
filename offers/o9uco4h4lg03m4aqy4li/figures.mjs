// Writes figures.json beside this file: Sandra Kelly Interior Design's Jimdo site against
// the rebuild, worked out by sandrakellyinteriordesign-website's own comparison code
// (src/lib/site-comparison.ts) and worded by its own words module
// (src/data/site-comparison.ts) from the runs committed in that repository, so the offer
// shows what its /site-comparison/ page shows and nothing here is typed in by hand.
// Model: offers/zicckwaitugbyxb305cr/figures.mjs. Not part of the build: run it again
// when that repository commits a newer run, then
// `npx prettier --write offers/<this folder>/figures.json`.
//
//   node offers/<this folder>/figures.mjs <sandrakellyinteriordesign-website>
//
// Node 22.18 or later, which loads the repository's TypeScript modules directly.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [repo] = process.argv.slice(2);
if (!repo) {
	console.error('usage: figures.mjs <sandrakellyinteriordesign-website>');
	process.exit(1);
}

const PREVIEW = 'https://sandrakellyinteriordesign-website.pages.dev/';
const COMPARISON = new URL('site-comparison/', PREVIEW).href; // '/site-comparison/' in its src/routes.ts

const load = (file) => import(pathToFileURL(join(repo, file)).href);
const commit = () =>
	execFileSync('git', ['-C', repo, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();

const lib = await load('src/lib/site-comparison.ts');
const words = await load('src/data/site-comparison.ts');
const { projectCatalog } = await load('src/config/projects.ts'); // generated from docs/discovery/projects.json
const { copy: c, outOf, seconds, sides, size } = words;
const g = c.glance;

// Every file matching docs/discovery/<folder>/*/<name>, keyed as the page's
// import.meta.glob keys them, so newestRun strips the same prefix.
function files(folder, name) {
	const out = {};
	for (const dir of readdirSync(join(repo, folder))) {
		const path = join(folder, dir, name);
		if (existsSync(join(repo, path))) out[`../../${path}`] = readFileSync(join(repo, path), 'utf8');
	}
	return out;
}
const json = (path) => JSON.parse(readFileSync(join(repo, path), 'utf8'));
const optional = (path) => (existsSync(join(repo, path)) ? json(path) : null);

// The runs src/pages/site-comparison.astro reads, picked the way it picks them: the
// newest audit run holding both the live and the launch side with the every-page.json
// beside it, the newest fact recall run of each side, and the geoctl reports beside each.
const auditRun = lib.newestRun(
	files('docs/discovery/seo-audit', 'result.json'),
	'audit run',
	lib.takenAt.audit,
	lib.hasBothSides
);
const recallRuns = files('docs/discovery/aeo', 'result.json');
const liveRecall = lib.newestRun(
	recallRuns,
	'fact recall run of the live side',
	lib.takenAt.factRecall,
	lib.hasSide('live')
);
const launchRecall = lib.newestRun(
	recallRuns,
	'fact recall run of the launch side',
	lib.takenAt.factRecall,
	lib.hasSide('launch')
);

const audit = lib.compareSites(JSON.parse(auditRun.text));
const every = lib.everyPage(json(`${auditRun.dir}every-page.json`));
const agents = lib.agentReadiness(JSON.parse(liveRecall.text), JSON.parse(launchRecall.text), {
	live: json(`${liveRecall.dir}geoctl-live.json`),
	launch: json(`${launchRecall.dir}geoctl-launch.json`),
	production: optional(`${launchRecall.dir}geoctl-production.json`)
});

// From here to `cards`, the page's own frontmatter, line for line where it makes a
// figure, so each value is the string the page prints.
const { home, method } = audit;
const good = (lib.GOOD_LCP_MS / 1000).toFixed(1);
const oursBots = agents.geoctl.production ?? agents.geoctl.launch;
const liveBots = agents.geoctl.live;
const weightTimes = Math.round(home.bytes.before / home.bytes.after);

// Keyed so the offer can order them and put each beside the concern it measures.
const cards = {
	weight: {
		title: g.weight.title,
		before: size(home.bytes.before),
		after: size(home.bytes.after),
		note: weightTimes >= 2 ? g.weight.smaller(weightTimes) : g.weight.notSmaller
	},
	lcp: {
		title: g.lcp.title,
		before: seconds(home.lcpMs.before),
		after: seconds(home.lcpMs.after),
		note: g.lcp.note(good)
	},
	call: {
		title: g.call.title,
		before: outOf(every.withPhoneLink.before, every.pages.before),
		after: outOf(every.withPhoneLink.after, every.pages.after),
		note: g.call.note(every.statesPhone.before, every.pages.before)
	},
	photographs: {
		title: g.photographs.title,
		before: outOf(every.imagesDescribed.before, every.images.before),
		after: outOf(every.imagesDescribed.after, every.images.after),
		note: [
			g.photographs.note,
			every.oursUndescribedIsOneMark
				? g.photographs.mark(every.images.after - every.imagesDescribed.after)
				: ''
		]
			.filter(Boolean)
			.join(' ')
	},
	assistants: {
		title: g.assistants.title,
		before: outOf(liveBots.refused.length, liveBots.bots),
		after: outOf(oursBots.refused.length, oursBots.bots),
		note:
			liveBots.refused.length > 0
				? [
						g.assistants.note(liveBots.refused, liveBots.statuses.join(', ')),
						liveBots.robotsAllows ? g.assistants.unseen : ''
					]
						.filter(Boolean)
						.join(' ')
				: g.assistants.none
	},
	facts: {
		title: g.facts.title,
		before: outOf(agents.home.text.before, agents.home.expected),
		after: outOf(agents.home.text.after, agents.home.expected),
		note: g.facts.note(agents.home.expected)
	}
};

const figures = {
	name: 'Sandra Kelly Interior Design',
	current: `https://www.${method.beforeHost}/`,
	preview: PREVIEW,
	comparison: COMPARISON,
	sides,
	projects: projectCatalog.projects.length, // named projects in her gallery, each a page on the new site
	measured: {
		before: method.beforeDate,
		after: method.afterDate,
		crawled: method.crawled ? lib.plainDate(method.crawled) : null,
		lighthouse: method.lighthouseVersion,
		commit: method.commit
	},
	source: {
		commit: commit(),
		audit: auditRun.path,
		everyPage: `${auditRun.dir}every-page.json`,
		aeoLive: liveRecall.path,
		aeoLaunch: launchRecall.path
	},
	glance: {
		heading: g.heading,
		cards,
		// The same measurements as numbers, for a sentence the offer computes.
		numbers: {
			goodLcpSeconds: lib.GOOD_LCP_MS / 1000,
			home: { bytes: home.bytes, lcpMs: home.lcpMs },
			lcpGood: audit.lcpGood,
			pages: every.pages,
			statesPhone: every.statesPhone,
			withPhoneLink: every.withPhoneLink,
			images: every.images,
			imagesDescribed: every.imagesDescribed,
			crawlers: {
				asked: liveBots.bots,
				refusedBefore: liveBots.refused,
				refusedAfter: oursBots.refused
			},
			homeFacts: agents.home
		}
	},
	// What the comparison page itself says under "Where the new site is no better", so
	// the offer can say the comparison is not one-sided without restating it.
	honest: { heading: c.honest.heading }
};

const out = join(dirname(fileURLToPath(import.meta.url)), 'figures.json');
writeFileSync(out, `${JSON.stringify(figures, null, '\t')}\n`);
console.log(`wrote ${out}`);
console.log(
	`  audit ${auditRun.path}\n  aeo live ${liveRecall.path}\n  aeo launch ${launchRecall.path}`
);
