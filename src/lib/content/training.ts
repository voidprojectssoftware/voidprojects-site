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

export interface TrainingGroup {
	id: 'individuals' | 'small-businesses' | 'enterprises'; // anchor on the page
	title: string;
	short: string; // one line under the title on the group picker
	lead: string;
	packages: TrainingPackage[];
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
				usd: 750,
				priceNote: 'All four sessions.'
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
				body: 'An engineer spends a morning with you and your staff, sees where the time goes, and picks the three tasks AI can help with first. You get a short written plan in plain words.',
				price: '$900',
				usd: 900
			},
			{
				name: 'Team Workshop',
				suits: 'Teams of 2 to 20 who should all be on the same page.',
				body: 'A half-day, hands-on session at your place, on the tools you already pay for and your own examples. Includes a one-page cheat sheet and simple rules for what not to paste into AI.',
				price: '$1,200',
				usd: 1200,
				priceNote: 'Up to 10 people. Groups of 11 to 20 get a second trainer, for $2,400.'
			},
			{
				name: 'Build and Train',
				suits: 'Businesses ready to put AI on one real process.',
				body: 'We set up one AI workflow, like answering common customer questions, drafting quotes or booking reminders, then train the people who run it. Includes 30 days of follow-up.',
				price: 'From $3,000',
				priceNote: 'Priced once we’ve seen the process.'
			}
		],
		note: 'Already have a website with us? Your walkthrough can include what your site could do with AI, like answering questions or taking bookings.'
	},
	{
		id: 'enterprises',
		title: 'For enterprises',
		short: 'Leaders, departments and systems',
		lead: 'For larger organizations that need AI used well and safely across teams.',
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
				usd: 2400,
				priceNote: 'Up to 15 people over four weeks. Larger rollouts add trainers.'
			},
			{
				name: 'AI Implementation',
				suits: 'Organizations ready to build AI into their systems.',
				body: 'Our engineers, with years of enterprise application work, build AI into an existing process or system and train the people who run it.',
				price: 'Quoted',
				priceNote: 'Priced from the system and the team it needs.'
			}
		]
	}
];

export const TRAINING_SUPPORT = {
	title: 'Ongoing support, with any package',
	body: 'A monthly check-in and help by text or email as your team’s questions come up, so the training sticks.',
	price: '$300 a month'
};

// Remote and in-person. In person costs the same as remote in the Memphis area; elsewhere,
// travel is added to the quote.
export const TRAINING_FORMATS = {
	title: 'Remote or in person',
	body: 'We’re based in Memphis and train companies anywhere. Every package runs over video or at your place. In the Memphis area, in person costs the same as remote. Farther away, we add travel and tell you the total before you book.'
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
