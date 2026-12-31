// Copy for the services hub (/services), the AI Implementation and Software Modernization
// pages (the hub and homepage call modernization "Software Services"), and the service cards that toss into the homepage hero. Prices come only from the
// published pricing on /websites and /training; anything else is quoted. No client is named.
import { PRICING } from '$lib/content/websites.js';
import { TRAINING_SUPPORT } from '$lib/content/training.js';

export type ServiceId = 'training' | 'implementation' | 'websites' | 'modernization' | 'support';

export interface Service {
	id: ServiceId;
	href: string;
	title: string;
	short: string; // the homepage card's line
	body: string; // the hub card's paragraph
	price: string; // as shown on the hub card
	priceNote?: string;
	cta: string;
}

const staticSite = PRICING.find((p) => p.offer.monthly)!;
const smallestBlock = TRAINING_SUPPORT.blocks[0];

export const SERVICES: Service[] = [
	{
		id: 'training',
		href: '/training',
		title: 'AI Training',
		short: 'Learn AI on your own work, one on one or company wide.',
		body: 'Hands-on training for individuals, small businesses and enterprises, on your real tasks with the tools you already have. Remote anywhere, or in person.',
		price: 'From $300',
		priceNote: 'Packages for every size of team.',
		cta: 'See the packages'
	},
	{
		id: 'implementation',
		href: '/ai-implementation',
		title: 'AI Implementation',
		short: 'We build AI into the work your business already does.',
		body: 'We take a process your people run by hand, build AI into it and train the people who run it. Less busywork, same people, better days.',
		price: 'From $3,000',
		priceNote: 'Small businesses. Enterprise work is quoted.',
		cta: 'How it works'
	},
	{
		id: 'websites',
		href: '/websites',
		title: 'Websites',
		short: 'Custom sites from engineers, at site-builder prices.',
		body: 'Static and dynamic websites for businesses and causes, hosted and kept up by us. You talk to an engineer, never the technical side.',
		price: `From ${staticSite.spoken}`,
		priceNote: 'No build fee. Free for causes when we can.',
		cta: 'See websites'
	},
	{
		id: 'modernization',
		href: '/modernization',
		title: 'Software Services',
		short: 'Old business software, rebuilt without losing what works.',
		body: 'Aging desktop and server software rebuilt on a modern stack, step by step, with every fault and security hole in the old system written up along the way.',
		price: 'Quoted',
		priceNote: 'A fixed price up front, or as the work goes.',
		cta: 'How we modernize'
	},
	{
		id: 'support',
		href: '/training#support',
		title: 'Support Blocks',
		short: 'Hours with an engineer, used however you like.',
		body: 'Questions, calls and reviews of what you’ve built with AI, from a seasoned engineer. Open to anyone, with or without a package.',
		price: `${smallestBlock.hours} hours for ${smallestBlock.price}`,
		priceNote: TRAINING_SUPPORT.terms,
		cta: 'See Support Blocks'
	}
];

export const serviceById = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;

export const SERVICES_HERO = {
	title: 'What we do',
	tagline: 'Engineers who put AI to work for you.',
	body: 'Training, building and modernizing, from a Memphis developer collective with years of enterprise experience. Every job is led by a seasoned engineer, start to finish.'
};

// Why us, told once on the hub and echoed on the service pages.
export const SERVICES_WHY: { title: string; body: string }[] = [
	{
		title: 'Enterprise engineers',
		body: 'Most of us come from years of large-enterprise application work. That’s the bar we build to, whatever the size of the job.'
	},
	{
		title: 'AI in our own work, every day',
		body: 'We build with our own agentic tooling. We teach and sell what we use, not what we read about.'
	},
	{
		title: 'You always talk to a person',
		body: 'An engineer listens, shows you progress at every step, and turns your feedback into changes fast.'
	}
];

export const SERVICES_CONTACT = {
	title: 'Tell us what you need',
	body: 'Not sure which service fits? Describe the problem in your own words. A person reads every message and writes back.',
	message:
		'I’m interested in (AI training / AI implementation / a website / modernizing software): \n\nWhat I’d like help with: '
};

// /ai-implementation
export const IMPLEMENTATION = {
	hero: {
		title: 'AI Implementation',
		tagline: 'AI built into the work you already do.',
		body: 'We don’t sell you a chatbot and leave. We find the work that eats your team’s time, build AI into it and train the people who run it.'
	},
	// Kinds of work we automate; floated as small cards around the hero.
	examples: [
		{
			title: 'Answer customer questions',
			body: 'On your site, by email or by text, in your voice.'
		},
		{ title: 'Take bookings and orders', body: 'Straight into the calendar or system you use.' },
		{ title: 'Read documents', body: 'Pull what matters out of forms, invoices and statements.' },
		{ title: 'Draft the routine replies', body: 'Your staff review and send, in seconds.' },
		{ title: 'Search your own know-how', body: 'Ask your files and policies in plain words.' },
		{
			title: 'Report without the spreadsheet',
			body: 'Weekly numbers gathered and summed up for you.'
		}
	],
	steps: [
		{
			title: 'Find the work',
			body: 'An engineer sits with you, sees where the time goes, and picks the process AI can help with first.'
		},
		{
			title: 'Build it in',
			body: 'We build AI into that process, with the tools and systems you already use wherever we can.'
		},
		{
			title: 'You see it working',
			body: 'A working version early, on your real work, and every round of your feedback shapes the next.'
		},
		{
			title: 'Train your people',
			body: 'The people who run the process learn to use it, check it and get the most from it.'
		},
		{
			title: 'Stay with you',
			body: 'Follow-up after launch, and Support Blocks for whatever comes up next.'
		}
	],
	safety: {
		title: 'Used well and used safely',
		body: 'We keep a person in charge of anything that matters, keep your data where it belongs, and tell you plainly what AI shouldn’t do for you.'
	},
	pricing: [
		{
			title: 'Small businesses',
			price: 'From $3,000',
			body: 'Build and Train: we automate one manual workflow and train the people who run it, with 30 days of follow-up. Priced once we’ve seen the workflow.',
			link: { href: '/training#small-businesses', label: 'Part of our small-business training' }
		},
		{
			title: 'Enterprises',
			price: 'Quoted',
			body: 'AI built into existing systems and processes by engineers with years of enterprise application work, with your teams trained to run it.',
			link: { href: '/training#enterprises', label: 'Pairs with enterprise training' }
		}
	],
	contact: {
		title: 'What would you hand to AI?',
		body: 'Tell us the task that eats your week. A person reads every message and writes back.',
		message:
			'I’d like help building AI into how we work.\n\nThe task that takes the most time: \n\nAbout my business: '
	}
};

// /modernization
export const MODERNIZATION = {
	hero: {
		title: 'Software Modernization',
		tagline: 'Old software, rebuilt without losing what works.',
		body: 'Your business runs on software that’s older than some of your staff. We rebuild it on a modern stack, one milestone at a time, while the old system keeps running.'
	},
	// The signs that it's time, floated as small cards around the hero.
	signs: [
		'Only one person knows how it works',
		'It runs on hardware or an OS nobody sells',
		'Every update is a risk',
		'Security reviews keep finding problems',
		'Your customers want features it can’t take'
	],
	steps: [
		{
			title: 'Map what you have',
			body: 'We read the old system end to end: what it does, what it talks to, and who depends on it.'
		},
		{
			title: 'Write up every fault',
			body: 'You get a plain-language report of the bugs and security holes we find in the old system, most serious first, so you know what you’re carrying.'
		},
		{
			title: 'Agree the requirements',
			body: 'A checklist of what the new system must do, reviewed with you before we build.'
		},
		{
			title: 'Build in milestones',
			body: 'Working demos at set milestones, tested side by side against the old system on your real data.'
		},
		{
			title: 'Pilot, then switch over',
			body: 'A pilot with your own users first. The old system stays up until you accept the new one.'
		}
	],
	gains: [
		{
			title: 'Modern and supported',
			body: 'Current languages, current platforms, and code more than one person can maintain.'
		},
		{
			title: 'Safer',
			body: 'The security holes in the old system fixed, and tests that keep them fixed.'
		},
		{
			title: 'Ready for AI',
			body: 'Once it’s modern, AI can be built into it. We can do that too.'
		}
	],
	pricing: {
		title: 'Two ways to pay',
		body: 'Every modernization is quoted after we’ve seen the system. You choose how to pay:',
		options: [
			{
				title: 'Fixed price',
				body: 'One price agreed up front from our estimate, paid by milestone.'
			},
			{
				title: 'As the work goes',
				body: 'Billed for the engineering time and the AI usage the work actually takes, itemized.'
			}
		]
	},
	contact: {
		title: 'Tell us about your system',
		body: 'What it does, what it runs on and what worries you about it. A person reads every message and writes back.',
		message:
			'I have software that needs modernizing.\n\nWhat it does: \n\nWhat it runs on (language, platform, how old): \n\nWhat worries me about it: '
	}
};
