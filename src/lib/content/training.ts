// Copy for the /training page: AI training for individuals, small businesses and
// enterprises, remote or in person. Package prices come from internal hour estimates
// scaled by how many of us a package needs; the hourly rate itself never appears here.

export interface TrainingPackage {
	name: string;
	suits: string; // who it suits, as a short line
	body: string; // what the client gets
	price: string; // as shown on the card, e.g. "$300" or "From $3,000"
	usd?: number; // the JSON-LD Offer price; absent where the package is quoted
	priceNote?: string; // what the price covers or how it scales
}

export interface TrainingBundle {
	name: string;
	body: string;
	steps: { name: string; body: string }[];
	price: string;
	priceNote?: string;
}

export interface TrainingGroup {
	id: 'individuals' | 'small-businesses' | 'enterprises'; // anchor on the page
	title: string;
	short: string; // one line under the title on the group picker
	lead: string;
	packages: TrainingPackage[];
	bundle?: TrainingBundle; // the group's packages sold together, in order
	trust?: string; // why this group can trust who trains them, shown under the lead
	note?: string;
}

export const TRAINING_HERO = {
	title: 'AI Training',
	tagline: 'Learn AI on your own work, from engineers who use it every day.',
	where: 'Remote anywhere, or in person. Based in Memphis.'
};

export const TRAINING_INTRO = {
	title: 'AI doesn’t have to replace people. It can make room for them.',
	body: [
		'We teach you, your team or your whole company to hand the busywork to AI and keep the parts that need a person.',
		'We don’t lecture about the future of work. We sit down with your real tasks and leave you with things that already save you time.'
	]
};

// Who does the teaching: the trust line shown right under the hero.
export const TRAINING_TRUST = {
	title: 'Always a seasoned engineer',
	emphasis: 'We’re not AI gurus.', // shown bold in the accent color, ahead of body
	body: 'We’re working professionals who use AI every day in our own engineering work. Whichever package you choose, the person helping you is always a seasoned engineer with years of experience in the industry.'
};

export const TRAINING_STEPS: { title: string; body: string }[] = [
	{ title: 'We talk', body: 'Tell us what eats your time, in your own words.' },
	{
		title: 'We learn your work',
		body: 'An engineer looks at how you actually do things today.'
	},
	{
		title: 'You learn by doing',
		body: 'Hands-on sessions on your real tasks, with the tools you already have where we can.'
	},
	{ title: 'We check back', body: 'Questions come up once you’re using it. We answer them.' }
];

export const TRAINING_GROUPS: TrainingGroup[] = [
	{
		id: 'individuals',
		title: 'For individuals',
		short: 'One on one, around your own work',
		lead: 'For anyone who wants AI to help with their every day: owners, freelancers, job seekers and professionals.',
		packages: [
			{
				name: 'AI Kickstart',
				suits: 'You’re new to AI, or tried it and gave up.',
				body: 'One 90-minute session, one on one. We set up an assistant with you, show you how to ask it well, and use it on three tasks from your own week.',
				price: '$300',
				usd: 300
			},
			{
				name: 'AI Coaching',
				suits: 'You use AI a little and want it to do more.',
				body: 'Four weekly one-hour sessions, one on one. We build habits and a few small automations around your real work, and you leave with your own playbook.',
				price: '$750',
				usd: 750
			},
			{
				name: 'Ask an Engineer',
				suits: 'You have a question about AI and want a straight answer.',
				body: 'Bring any AI question to one of our engineers, on a call or by message. Your first 15 minutes are free; after that, use a Support Block.',
				price: 'First 15 minutes free'
			}
		]
	},
	{
		id: 'small-businesses',
		title: 'For small businesses',
		short: 'Owners and teams up to about 20',
		lead: 'For shops, salons, offices and service businesses, from a single owner to about 20 people.',
		packages: [
			{
				name: 'AI Walkthrough',
				suits: 'Owners who don’t know where AI fits yet.',
				body: 'An engineer spends a morning with you and your staff, sees where the time goes, and picks the three tasks AI can help with first.',
				price: '$900',
				usd: 900
			},
			{
				name: 'Team Workshop',
				suits: 'Teams of 2 to 20.',
				body: 'A half-day, hands-on session, on-site at your office or online. Together we add AI automation to your team’s existing processes, so everyone leaves with those processes already improved and comfortable enough to use AI day to day.',
				price: '$1,200',
				usd: 1200
			},
			{
				name: 'Build and Train',
				suits: 'Businesses ready to automate real work with AI.',
				body: 'We take a manual workflow at your company, automate it with AI and train the people who run it. When we’re done, that work takes less time and effort. Includes 30 days of follow-up.',
				price: 'From $3,000'
			}
		],
		bundle: {
			name: 'AI Rollout Bundle',
			body: 'All three, in order, so AI takes hold across the company and keeps paying off.',
			steps: [
				{
					name: 'AI Walkthrough',
					body: 'Start with the owner and find where AI fits first. Free with the bundle.'
				},
				{
					name: 'Team Workshop',
					body: 'Bring one or more of your teams into AI on their own processes.'
				},
				{
					name: 'Build and Train',
					body: 'Build out automations with those teams and keep training to get the most from them.'
				}
			],
			price: 'From $4,200',
			priceNote:
				'The AI Walkthrough is free, and the bundle comes with a 5-hour Support Block. Includes one Team Workshop for up to 10 people; more teams add workshops.'
		},
		note: 'Already have a website with us? Your walkthrough can include what your site could do with AI, like answering questions or taking bookings.'
	},
	{
		id: 'enterprises',
		title: 'For enterprises',
		short: 'Leaders, departments and systems',
		lead: 'For larger organizations that need AI used well and safely across teams.',
		trust:
			'Your teams are always trained by an engineer who has worked inside large enterprises. Most of our team comes from that world.',
		packages: [
			{
				name: 'Leadership Briefing',
				suits: 'Executives deciding where AI belongs.',
				body: 'A working session on what AI can and can’t do today, the risks, the guardrails to set, and where to start. You leave with a short list of first projects.',
				price: '$1,200',
				usd: 1200
			},
			{
				name: 'Team Enablement',
				suits: 'Departments rolling AI out to staff.',
				body: 'Role-based training groups over several weeks, a usage policy your teams can follow, and people inside who keep it going.',
				price: '$2,400 per group',
				usd: 2400
			},
			{
				name: 'AI Implementation',
				suits: 'Organizations ready to build AI into their systems.',
				body: 'Our engineers, with years of enterprise application work, build AI into an existing process or system and train the people who run it.',
				price: 'Quoted'
			}
		],
		bundle: {
			name: 'Enterprise AI Rollout',
			body: 'All three, in order, from the leadership table to your systems.',
			steps: [
				{
					name: 'Leadership Briefing',
					body: 'Leaders decide where AI belongs and set the guardrails. Free with the bundle.'
				},
				{
					name: 'Team Enablement',
					body: 'Train the departments that will use it, with a usage policy they can follow.'
				},
				{
					name: 'AI Implementation',
					body: 'Build AI into your systems and train the people who run them.'
				}
			],
			price: 'Quoted',
			priceNote:
				'The Leadership Briefing is free, and the bundle comes with a 10-hour Support Block. Team Enablement is $2,400 per group; AI Implementation is quoted.'
		}
	}
];

// Preset blocks of help hours, sold on their own and included in the bundles. Prices only;
// the hourly rate stays off the page.
export const TRAINING_SUPPORT = {
	title: 'Support Blocks',
	lead: 'Just want general help?',
	body: 'Need a hand with a rollout you’ve already started, or want a professional to answer your questions? Buy a block of hours and use it however you like: calls, questions, reviews of what you’ve built. Open to anyone, with or without a package.',
	blocks: [
		{ hours: 5, price: '$750' },
		{ hours: 10, price: '$1,400', note: 'Save about 7%' },
		{ hours: 20, price: '$2,600', note: 'Save about 13%' }
	],
	// Bigger or ongoing needs: no hourly rate shown, priced on request.
	quote: {
		label: 'More than 20 hours',
		price: 'Quoted',
		note: 'For bigger or ongoing needs. Ask for a quote'
	},
	terms: 'Hours are good for 6 months from purchase.'
};

// Remote and in-person. In person costs the same as remote in the Memphis area; elsewhere,
// travel is added to the quote.
export const TRAINING_FORMATS = {
	title: 'Remote or in person',
	body: 'We’re based in Memphis and train companies anywhere. Every package runs online or on-site at your office. In the Memphis area, in person costs the same as remote. Farther away, we add travel and tell you the total before you book.'
};

export const TRAINING_CONTACT = {
	title: 'Let’s talk about your training',
	body: 'Who it’s for and what eats your time. A person reads every message and writes back.',
	message:
		'I’m interested in AI training for (me / my team / my company): \n\nWhat I’d like help with: '
};

// "From $300": the lowest set price in a group, for the group picker.
export function groupFrom(group: TrainingGroup): string | undefined {
	const prices = group.packages.flatMap((p) => (p.usd === undefined ? [] : [p.usd]));
	if (!prices.length) return undefined;
	return `From $${Math.min(...prices).toLocaleString('en-US')}`;
}
