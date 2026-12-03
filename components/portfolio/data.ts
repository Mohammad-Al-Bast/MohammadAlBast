/**
 * Single source of truth for all site copy, links and images.
 * Edit content here, not in JSX.
 *
 * Copy is written from Mohammad's real background and GitHub work.
 * Do not name past employers in the copy. Name a client only where they agreed to it
 * (their own case study or testimonial).
 *
 * Projects live in Payload CMS; the `projects` below are local placeholders, shown only when
 * DATABASE_URL is unset. Entries marked `// PLACEHOLDER` are dummy content.
 */

export const site = {
	name: "Mohammad Al Bast",
	role: "Full-Stack Web Developer & Webflow Expert",
	tagline: "Build Something That Matters",
	location: "Zahlé, Lebanon",
	phone: { label: "+961 3 279 355", href: "tel:+9613279355" },
	email: {
		label: "contact@mohammadalbast.com",
		href: "mailto:contact@mohammadalbast.com",
	},
	github: "https://github.com/Mohammad-Al-Bast",
	linkedin: "https://www.linkedin.com/in/mohammad-al-bast",
	portrait: "/images/MB.JPEG",
	// Booking page (e.g. "https://cal.com/your-name/intro"). Leave empty to hide every "Book a call" button.
	booking: "https://cal.com/mohammad-al-bast/intro",
	// CV in /public (e.g. "/cv/Mohammad-Al-Bast-CV.pdf"). Leave empty to hide every CV button.
	cv: "/cv/Mohammad-Al-Bast-CV.pdf",
};

// Search and social-share copy. Keep titles under 60 characters and descriptions around 150–160.
export const seo = {
	// Home page <title>. Other pages use "<page> — Mohammad Al Bast".
	title: "Mohammad Al Bast — Webflow Developer & Full-Stack Engineer",
	description:
		"Freelance Webflow developer and full-stack engineer in Lebanon: Webflow sites and Next.js, Node.js, NestJS and PostgreSQL apps for clients in the Gulf and worldwide.",
	// Where you take work; used in structured data so search engines can match regional searches.
	areaServed: ["Beirut", "Zahlé", "Beqaa", "Lebanon", "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Worldwide (remote)"],
	projectsTitle: "Projects",
	projectsDescription:
		"Webflow builds, Next.js and React apps and Node.js / NestJS APIs on PostgreSQL by Mohammad Al Bast, with the challenges, solutions and stack behind each one.",
	// Text on the generated share image (1200×630) used when a page is posted on LinkedIn, X, Slack or WhatsApp.
	shareImage: {
		eyebrow: "FULL-STACK DEVELOPER & WEBFLOW EXPERT",
		headline: "Webflow sites your team can run. Web apps that hold up.",
		footer: "TypeScript · Next.js · Node.js · NestJS · PostgreSQL · Webflow",
	},
};

// Shown as icons in the hero and the footer. To add a platform, put its SVG in /public/logos and add a line here.
export const socialLinks = [
	{ label: "GitHub", href: site.github, icon: "/logos/github.svg" },
	{ label: "LinkedIn", href: site.linkedin, icon: "/logos/linkedin.svg" },
];

export const contact = {
	title: "Tell me about your project",
	intro: "A few lines are enough. I reply within one working day.",
	requiredNote: "All fields are required.",
	projectTypes: [
		"Webflow site",
		"Web application",
		"Integration or automation",
		"CMS or product catalog",
		"Care plan",
		"Job or agency collaboration",
		"Something else",
	],
	success: "Thanks, your message is on its way. I'll reply within one working day.",
	bookingLabel: "Book a 20-min call",
	cvLabel: "View CV",
};

// `section` is the home page section id that marks the link active while it's in view.
// `pages` lists other paths (and everything under them) where the link counts as active.
export const navLinks = [
	{ label: "EXPERTISE", href: "/#expertise", section: "expertise", pages: [] as string[] },
	{ label: "SERVICES", href: "/services", section: "services", pages: ["/services"] },
	{ label: "PORTFOLIO", href: "/projects", section: "portfolio", pages: ["/projects"] },
	{ label: "ABOUT ME", href: "/about", section: "about", pages: ["/about"] },
];

// The footer repeats the nav and adds the contact page (the header's Contact button opens the dialog instead).
export const footerLinks = [
	...navLinks.map(({ label, href }) => ({ label, href })),
	{ label: "CONTACT", href: "/contact" },
];

export const legalLinks = [{ label: "Privacy Policy", href: "/privacy-policy" }];

export const privacyPolicy = {
	title: "Privacy Policy",
	// Search result snippet for /privacy-policy.
	description: "How the portfolio website of Mohammad Al Bast handles visitor data, analytics and contact details.",
	effectiveDate: "2026-11-01",
	intro: "This policy explains what happens to your information when you visit this portfolio website, which is run by Mohammad Al Bast. The site has no public accounts or newsletter, so it collects very little.",
	sections: [
		{
			title: "Information You Choose To Share",
			body: [
				"If you use the contact form, you share your name, email address, project type and message. The form sends these to Mohammad Al Bast by email through Resend, an email delivery service. They are not saved in the website’s database.",
				"If you email or call instead, your contact details and whatever you include in your message are received in the same way. This information is used only to reply to you and discuss any work you ask about, is kept only as long as needed for that, and is not sold.",
			],
			link: { label: "Resend’s Privacy Policy", href: "https://resend.com/legal/privacy-policy" },
		},
		{
			title: "Analytics",
			body: [
				"This site uses Vercel Web Analytics to understand how it is used, such as which pages are visited, the referring site, your browser, operating system and device type, and your approximate location at country level. It does not use cookies and reports this information in aggregate rather than identifying you personally.",
			],
		},
		{
			title: "Hosting & Server Logs",
			body: [
				"This site is hosted by Vercel, and some project images may be delivered through Cloudflare. As with most websites, these providers may process technical information such as your IP address and the time of your request in order to deliver the site and keep it secure.",
			],
			link: { label: "Vercel’s Privacy Policy", href: "https://vercel.com/legal/privacy-policy" },
		},
		{
			title: "Cookies",
			body: [
				"This site does not set cookies for visitors, including for tracking or advertising, so there are no cookie settings to manage. The private admin area uses a login cookie, which applies only to the site owner.",
			],
		},
		{
			title: "Links To Other Websites",
			body: [
				"This site links to other websites, such as GitHub, LinkedIn and a Cal.com booking page. Those websites have their own privacy policies, which apply once you leave this site.",
			],
		},
		{
			title: "Your Choices",
			body: [
				"You can ask to see, correct or delete any personal information you have shared by getting in touch using the email address below.",
			],
		},
		{
			title: "Changes To This Policy",
			body: [
				"This policy may be updated if the site changes. The effective date at the top of this page shows when it was last revised.",
			],
		},
		{
			title: "Contact",
			body: ["Send questions about this policy to:"],
			link: { label: site.email.label, href: site.email.href },
		},
	],
};

export const hero = {
	// Small line above the headline, inside the page's <h1>: carries the role and place search engines weigh most.
	eyebrow: "Freelance Webflow Developer & Full-Stack Engineer · Lebanon",
	titleStart: "Webflow sites ",
	titleHighlight: "your team can run.",
	titleEnd: " Web apps that hold up.",
	intro: "Freelance Webflow developer and full-stack engineer based in Lebanon, building for businesses and agencies across the Gulf, Europe and beyond. I work in TypeScript, React, Next.js, Node.js, NestJS and PostgreSQL.",
	primaryCta: { label: "View My Work", href: "/projects" },
	secondaryCta: { label: "Contact Me", href: "#contact" },
	// Shown by the terminal `status` command.
	status: {
		availability: "freelance, agency and full-time",
		replyTime: "within one working day",
		place: "Zahl\u00e9, Lebanon",
		timeZone: "Asia/Beirut",
	},
	// Shown by the terminal `now` command. Keep to one or two short lines and update them each month.
	now: [
		"Adding case studies to this portfolio (Next.js + Payload CMS)",
		"Webflow catalog sites with structured CMS collections",
		"Taking new freelance and agency projects",
	],
};

// `color` is the brand color each logo turns on hover (Simple Icons hex; Next.js uses white because its black would vanish on the dark page).
export const techLogos = [
	{ src: "/logos/typescript.svg", name: "TypeScript", color: "#3178C6" },
	{ src: "/logos/react.svg", name: "React", color: "#61DAFB" },
	{ src: "/logos/nextjs.svg", name: "Next.js", color: "#FFFFFF" },
	{ src: "/logos/nodejs.svg", name: "Node.js", color: "#5FA04E" },
	{ src: "/logos/nestjs.svg", name: "NestJS", color: "#E0234E" },
	{ src: "/logos/postgresql.svg", name: "PostgreSQL", color: "#4169E1" },
	{ src: "/logos/webflow.svg", name: "Webflow", color: "#146EF5" },
	{ src: "/logos/laravel.svg", name: "Laravel", color: "#FF2D20" },
];

export const stack = {
	eyebrow: "STACK",
	title: "Technologies That Power The Work",
	intro: "One developer across the whole build: TypeScript front ends, secure APIs, relational databases and Webflow sites your team can actually edit.",
	columns: [
		{
			title: "Frontend",
			description:
				"Type-safe, component-driven TypeScript interfaces that stay fast, accessible and responsive on every screen.",
			tags: [
				"TypeScript",
				"React",
				"Next.js (App Router)",
				"Tailwind CSS & shadcn/ui",
				"TanStack Query & Table",
				"React Hook Form & Zod",
				"HTML5, CSS3, JavaScript (ES6+)",
			],
		},
		{
			title: "Backend & Databases",
			description:
				"Node.js APIs in NestJS and Express, with authentication, role-based access and well-modelled PostgreSQL data behind them.",
			// Ordered by emphasis: Node.js stack and SQL first, PHP last.
			tags: [
				"Node.js & TypeScript",
				"NestJS & Express.js",
				"PostgreSQL & advanced SQL",
				"Prisma ORM, MySQL & MongoDB",
				"REST APIs & Swagger / OpenAPI",
				"JWT, MFA & RBAC",
				"Laravel & PHP",
			],
		},
		{
			title: "Webflow, AI & Collaboration",
			description:
				"Design-to-build handoff with clean structure, AI-assisted workflows that speed up delivery, and code your team can review.",
			tags: [
				"Webflow Designer, CMS & Interactions",
				"Client-First, GSAP & Finsweet",
				"Claude Code & AI-assisted development",
				"MCP integrations (Webflow, Figma, Notion)",
				"Figma & Adobe XD",
				"Git & GitHub",
				"Postman, Jira & Notion",
			],
		},
	],
};

export const services = {
	title: "Webflow & Web Development Services",
	intro: "From Webflow builds to full-stack web applications, I work with businesses and agencies to take projects from design to deployment, and keep them maintainable after launch.",
	bilingualLabel: "EN / AR ready",
	items: [
		{
			number: "01",
			tag: "Webflow",
			titleBefore: "End-to-End ",
			highlight: "Webflow",
			titleAfter: " Implementation",
			description:
				"As your Webflow developer, I build Client-First sites with structured CMS collections, reusable components, interactions and custom code, handed off so your team can edit content without breaking the layout.",
			builds: ["Marketing and portfolio sites", "Landing pages built to convert", "White-label builds for agencies"],
			cta: "Start a Webflow Project",
			visual: "cms" as const,
			contactType: "Webflow site",
			bilingual: true,
			// ---- service page (/services/webflow-development) ----
			slug: "webflow-development",
			seoTitle: "Freelance Webflow Developer in Lebanon",
			seoDescription:
				"Webflow development from Figma or Adobe XD to launch: Client-First structure, CMS collections, interactions and custom code your team can edit. EN / AR ready.",
			summary: [
				"I build Webflow sites from your Figma or Adobe XD designs using Client-First structure, so every class, component and CMS collection has a clear name and your team can edit content without breaking the layout.",
				"I've been building Webflow sites since 2021 and have delivered more than ten for businesses and agencies in Lebanon, the Gulf and Europe, from landing pages to CMS-driven catalogs, including white-label builds under an agency's brand.",
			],
			idealFor: [
				"Marketing teams who want to publish without waiting on a developer",
				"Agencies that need a white-label Webflow developer",
				"Businesses moving off a site that is outdated or hard to edit",
				"Brands that need English and Arabic pages",
			],
			deliverables: [
				{ title: "Pixel-accurate build", body: "Responsive pages built from your Figma or Adobe XD files and checked on desktop, tablet and phone." },
				{ title: "Client-First structure", body: "Consistent class naming and reusable components, so the site stays easy to extend after handoff." },
				{ title: "CMS collections", body: "Structured collections for products, posts, team members, FAQs or anything you publish often, with filtering and search where needed." },
				{ title: "Interactions & animation", body: "Webflow Interactions and GSAP for motion that supports the content instead of slowing it down." },
				{ title: "Custom code where Webflow stops", body: "Embeds, scripts and API calls for forms, integrations and features Webflow doesn't do on its own." },
				{ title: "SEO & performance basics", body: "Clean headings, meta titles and descriptions, alt text, redirects and optimized images set up before launch." },
			],
			faq: [
				{
					question: "How long does it take to build a Webflow site?",
					answer: "It depends on the number of pages, CMS collections and interactions. Send a few lines about the project or book a short call, and I'll come back with a clear quote and an honest timeline before any work starts.",
				},
				{
					question: "Can you build my Webflow site from an existing Figma design?",
					answer: "Yes. I build from Figma or Adobe XD files, matching spacing, typography and breakpoints, and I flag anything that needs a design decision before building it.",
				},
				{
					question: "Can you take over or fix an existing Webflow site?",
					answer: "Yes. I can review an existing Webflow project, clean up its structure and CMS, fix layout issues and keep building on it, whoever built it originally.",
				},
				{
					question: "Do you build Arabic and right-to-left Webflow sites?",
					answer: "Yes. Arabic is my native language, so I build bilingual English and Arabic Webflow sites with right-to-left layouts that read naturally in both languages.",
				},
			],
			relatedCategories: ["Webflow"] as ProjectCategory[],
			tech: ["Webflow Designer & CMS", "Client-First", "Webflow Interactions", "GSAP", "Finsweet", "Figma & Adobe XD", "Custom JavaScript"],
		},
		{
			number: "02",
			tag: "Full-Stack",
			titleBefore: "",
			highlight: "Web Application",
			titleAfter: " Development",
			description:
				"As a Node.js and NestJS developer, I build full-stack TypeScript apps: React or Next.js on the front, NestJS or Express APIs behind them and PostgreSQL underneath, with authentication, role-based access and clean SQL, from schema to deployment.",
			builds: ["Learning platforms and admin suites", "Dashboards with server-driven tables", "Bilingual EN and AR interfaces"],
			cta: "Build a Web App",
			visual: "code" as const,
			contactType: "Web application",
			bilingual: true,
			// ---- service page (/services/web-application-development) ----
			slug: "web-application-development",
			seoTitle: "Next.js & NestJS Web App Development",
			seoDescription:
				"Full-stack TypeScript web applications: React and Next.js front ends, Node.js and NestJS APIs and PostgreSQL databases, with authentication and role-based access.",
			summary: [
				"I build full-stack web applications in TypeScript end to end: React or Next.js on the front, NestJS or Express APIs behind them and PostgreSQL underneath, so one developer owns the whole build, from database schema to deployment.",
				"That includes learning platforms, admin suites and dashboards with server-driven tables, with JWT authentication, multi-factor login and role-based access where the product needs it, and Swagger / OpenAPI docs for the APIs.",
			],
			idealFor: [
				"Startups that need a first version built properly",
				"Businesses replacing spreadsheets with an internal tool",
				"Teams that need a second developer on an existing codebase",
				"Products that need English and Arabic interfaces",
			],
			deliverables: [
				{ title: "Front end", body: "React and Next.js (App Router) interfaces in TypeScript, styled with Tailwind CSS and shadcn/ui, with forms validated by React Hook Form and Zod." },
				{ title: "APIs", body: "NestJS or Express REST APIs with clear modules, input validation and Swagger / OpenAPI documentation." },
				{ title: "Database", body: "PostgreSQL schemas designed around your data, with Prisma and hand-written SQL where performance matters." },
				{ title: "Authentication & access", body: "JWT sessions, multi-factor login and role-based access control, so each user sees only what they should." },
				{ title: "Dashboards & data tables", body: "Admin screens with server-side sorting, filtering and pagination (TanStack Table and Query) that stay fast with large datasets." },
				{ title: "Deployment & handoff", body: "Environments, migrations and a reviewed Git history, so the next developer can pick the code up without a guide." },
			],
			faq: [
				{
					question: "Do you build both the front end and the back end?",
					answer: "Yes. I build the React or Next.js front end, the Node.js API and the PostgreSQL database, so one person is accountable for how the pieces fit together.",
				},
				{
					question: "Can you work on our existing codebase?",
					answer: "Yes. I can join an existing TypeScript, Node.js or Laravel project, learn its structure and ship features and fixes alongside your team through Git and pull requests your developers can review.",
				},
				{
					question: "Do you also work with Laravel and PHP?",
					answer: "Yes, when a project calls for it. My main stack is TypeScript with Node.js and NestJS, and I use Laravel and PHP for existing Laravel projects or when it suits the team.",
				},
				{
					question: "How do you keep a web application secure?",
					answer: "Authentication with JWT and multi-factor login, role-based access checked on the server, validated input on every endpoint and parameterized database queries. Security is part of the build, not an add-on at the end.",
				},
			],
			relatedCategories: ["Next.js", "React", "NestJS", "Laravel", "Full-Stack"] as ProjectCategory[],
			tech: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "Express.js", "PostgreSQL", "Prisma", "Swagger / OpenAPI"],
		},
		{
			number: "03",
			tag: "Integrations",
			titleBefore: "",
			highlight: "Integrations",
			titleAfter: " & Automation",
			description:
				"Connect your site to the tools you already run: POS and inventory syncs into Webflow, third-party APIs, CMS bulk imports and AI-assisted workflows that remove manual updates.",
			builds: ["POS and inventory syncs into Webflow", "Third-party API connections", "CMS bulk imports"],
			cta: "Automate a Workflow",
			visual: "integrations" as const,
			contactType: "Integration or automation",
			bilingual: false,
			// ---- service page (/services/integrations-automation) ----
			slug: "integrations-automation",
			seoTitle: "Webflow Integrations & API Automation",
			seoDescription:
				"Connect your website to the tools you already use: POS and inventory syncs into Webflow CMS, third-party APIs, bulk CMS imports and automated content updates.",
			summary: [
				"If someone on your team copies products, prices or stock levels into the website by hand, that work can be automated. I connect Webflow sites and web apps to POS systems, inventory tools and third-party APIs, so content stays up to date on its own.",
				"I've built syncs and bulk imports for catalogs with more than 100,000 products, using the Webflow API, Node.js scripts and AI-assisted workflows to check and map the data before it goes live.",
			],
			idealFor: [
				"Stores whose stock lives in a POS or inventory system",
				"Teams updating the website by hand every week",
				"Sites that need data from a third-party API",
				"Businesses moving a large catalog into Webflow",
			],
			deliverables: [
				{ title: "POS & inventory syncs", body: "Products, prices and stock pulled from your POS or inventory system into Webflow CMS on a schedule." },
				{ title: "Third-party API connections", body: "Your site connected to the services you already use, such as CRMs, booking tools or internal systems." },
				{ title: "Bulk CMS imports", body: "Spreadsheets and exports mapped into clean CMS collections, with images, references and categories intact." },
				{ title: "Data audits & cleanup", body: "Duplicates, missing fields and broken references found and fixed before they reach the live site." },
				{ title: "Automated workflows", body: "Scheduled jobs and AI-assisted steps that replace repetitive manual updates." },
			],
			faq: [
				{
					question: "Can Webflow sync with my POS or inventory system?",
					answer: "Yes, if the system offers an API or a regular export. I build a sync that reads products, prices and stock and updates Webflow CMS through the Webflow API, so the site matches your inventory without manual edits.",
				},
				{
					question: "How do you import thousands of products into Webflow?",
					answer: "With scripts that map your data to the CMS structure, upload images and set references in batches that respect Webflow's API limits. I've handled catalogs with more than 100,000 products this way.",
				},
				{
					question: "What if my system doesn't have an API?",
					answer: "A scheduled spreadsheet or CSV export is often enough. I can build an import that picks up the file and updates the site, and switch to an API later if the system adds one.",
				},
			],
			relatedCategories: ["Webflow", "Full-Stack"] as ProjectCategory[],
			tech: ["Webflow API", "Node.js", "TypeScript", "REST APIs", "PostgreSQL", "Claude Code & MCP integrations"],
		},
		{
			number: "04",
			tag: "CMS",
			titleBefore: "Scalable ",
			highlight: "CMS & Product Catalogs",
			titleAfter: "",
			description:
				"Product catalogs, brand directories and multi-site CMS schemas with bulk imports, data audits and filtering that stays fast as the content grows.",
			builds: ["Online stores with WhatsApp checkout", "Large catalogs with fast filtering", "Brand directories and multi-site schemas"],
			cta: "Plan a Catalog Build",
			visual: "catalog" as const,
			contactType: "CMS or product catalog",
			bilingual: true,
			// ---- service page (/services/cms-product-catalogs) ----
			slug: "cms-product-catalogs",
			seoTitle: "Webflow CMS & Product Catalog Development",
			seoDescription:
				"Product catalogs, brand directories and multi-site CMS schemas in Webflow, with bulk imports, data audits and filtering that stays fast as your content grows.",
			summary: [
				"A catalog site depends on its CMS structure. I plan collections, references and filters around how your customers search, so a catalog of a few hundred products and one of tens of thousands both stay fast and easy to manage.",
				"I've built auto parts catalogs, brand directories and online stores with WhatsApp checkout, including a catalog of more than 100,000 products, with English and Arabic support where it's needed.",
			],
			idealFor: [
				"Parts, equipment and product distributors",
				"Retailers who sell through WhatsApp or a showroom",
				"Brands with a large or growing product range",
				"Groups running several sites from shared data",
			],
			deliverables: [
				{ title: "CMS schema design", body: "Collections, reference fields and categories planned around your products before anything is built." },
				{ title: "Fast filtering & search", body: "Category, brand and attribute filters that keep large lists quick to browse." },
				{ title: "Bulk imports", body: "Your product data imported in bulk, with images and references mapped correctly." },
				{ title: "WhatsApp ordering", body: "Product pages that open a ready-made order message in WhatsApp, for businesses that sell through chat." },
				{ title: "Multi-site schemas", body: "Shared CMS structures for brands that run several related sites." },
				{ title: "Data audits", body: "Checks for duplicates, missing images and broken references as the catalog grows." },
			],
			faq: [
				{
					question: "How many products can a Webflow catalog hold?",
					answer: "It depends on your Webflow plan and how the data is structured. I plan the CMS around those limits from the start, and I've built a catalog with more than 100,000 products.",
				},
				{
					question: "Can customers order products through WhatsApp?",
					answer: "Yes. Product pages can open WhatsApp with the product name and details already filled in, which suits businesses whose customers prefer to order by chat.",
				},
				{
					question: "Can you move my existing catalog into Webflow?",
					answer: "Yes. I map your current data, whether it's a spreadsheet, another CMS or an export from your system, into a clean Webflow structure and import it in bulk.",
				},
			],
			relatedCategories: ["Webflow"] as ProjectCategory[],
			tech: ["Webflow CMS", "Finsweet", "Client-First", "Webflow API", "Node.js"],
		},
		{
			number: "05",
			tag: "Retainer",
			titleBefore: "Website ",
			highlight: "Care & Retainers",
			titleAfter: "",
			description:
				"A monthly plan for the site after launch: content and CMS updates, fixes, small features, performance checks and a short report, so you always have a developer on call.",
			builds: ["Content and CMS updates", "Fixes and small features", "Performance checks and a monthly report"],
			cta: "Start a Care Plan",
			visual: "care" as const,
			contactType: "Care plan",
			bilingual: false,
			// ---- service page (/services/website-care-plans) ----
			slug: "website-care-plans",
			seoTitle: "Website Care Plans & Maintenance",
			seoDescription:
				"Monthly website care for Webflow sites and web apps: content and CMS updates, fixes, small features, performance checks and a short monthly report.",
			summary: [
				"Launch is the start, not the end. A care plan gives you a developer on call each month for content and CMS updates, fixes, small features and performance checks, without hiring in-house or finding someone new every time something breaks.",
				"Each month ends with a short report on what changed and what's worth doing next. I can also take over a Webflow site or codebase built by someone else.",
			],
			idealFor: [
				"Teams without an in-house developer",
				"Sites that need regular content or CMS updates",
				"Businesses that inherited a site from another developer",
				"Owners who want problems fixed before customers notice",
			],
			deliverables: [
				{ title: "Content & CMS updates", body: "New pages, products, posts and copy changes handled for you." },
				{ title: "Fixes", body: "Layout bugs, broken links and form issues fixed quickly." },
				{ title: "Small features", body: "New sections, integrations and improvements added a little at a time." },
				{ title: "Performance checks", body: "Regular checks on page speed, images and SEO basics." },
				{ title: "Monthly report", body: "A short summary of what changed and what's worth doing next." },
			],
			faq: [
				{
					question: "What's included in a website care plan?",
					answer: "Content and CMS updates, fixes, small features, performance checks and a short monthly report. The plan is sized to how much your site changes each month.",
				},
				{
					question: "Can you maintain a website someone else built?",
					answer: "Yes. I start by reviewing the site or codebase, fix anything urgent and then handle updates as part of the plan, whether it's built in Webflow, Next.js or Laravel.",
				},
				{
					question: "How quickly do you respond to requests?",
					answer: "I reply within one working day, and Lebanon's time zone overlaps most of the working day in the Gulf and Europe.",
				},
			],
			// empty: the page shows the latest projects instead
			relatedCategories: [] as ProjectCategory[],
			tech: ["Webflow", "Next.js", "Node.js", "Laravel"],
		},
	],
};

export type Service = (typeof services.items)[number];

// The /services overview page, plus labels shared by the service pages.
export const servicesPage = {
	title: "Services",
	// <title> and search snippet for /services
	seoTitle: "Webflow & Web Development Services",
	seoDescription:
		"Webflow sites, full-stack web apps, integrations, CMS product catalogs and website care plans for businesses and agencies in Lebanon, the Gulf and worldwide.",
	intro: "From Webflow builds to full-stack web applications, I work with businesses and agencies to take projects from design to deployment, and keep them maintainable after launch. Pick a service to see what's included, how it works and related work.",
	learnMore: "Learn more",
	viewAll: "View All Services",
	labels: {
		included: "What's Included",
		idealFor: "Who It's For",
		process: "How It Works",
		tech: "Tools I Use",
		related: "Related Projects",
		// followed by the service name: "Questions About End-to-End Webflow Implementation"
		faq: "Questions About",
		others: "Other Services",
	},
	process: [
		{ title: "Discovery", body: "A short call or a few lines about what you need, who it's for and when you need it." },
		{ title: "Quote & plan", body: "A clear quote, scope and honest timeline before any work starts." },
		{ title: "Build", body: "Regular previews, so you see progress and give feedback as it happens." },
		{ title: "Launch & handoff", body: "Go-live with SEO basics and redirects checked, and a handoff so your team can manage the content." },
		{ title: "Care", body: "An optional monthly plan for updates, fixes and improvements after launch." },
	],
	help: {
		title: "Not Sure Which Service You Need?",
		body: "Tell me what you're trying to do and I'll recommend the right approach, whether that's Webflow, a custom build or a mix of both. I reply within one working day.",
		cta: "Ask Me",
	},
};

export const projectCategories = ["Webflow", "Next.js", "React", "NestJS", "Laravel", "Full-Stack"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/** Language ids understood by the code highlighter (lib/highlight.ts). */
export const snippetLanguages = ["typescript", "tsx", "javascript", "php", "css", "html", "json", "sql"] as const;
export type SnippetLanguage = (typeof snippetLanguages)[number];

export type CodeSnippet = {
	filename: string;
	language: SnippetLanguage;
	code: string;
};

export type ImageOrientation = 'portrait' | 'landscape';

export type Project = {
	slug: string;
	name: string;
	description: string;
	category: ProjectCategory;
	tags: string[];
	images: string[];
	imageAlts?: string[];
    /** Same order as `images`: phone screenshots are portrait, desktop ones landscape. */
    imageOrientations?: ImageOrientation[];
	snippet?: CodeSnippet;
	liveUrl: string;
	codeUrl: string;
	about: string;
	challenges: string;
	solutions: string;
	technologies: string[];
	/** ISO date of the last CMS edit; used for the sitemap and structured data. */
	updatedAt?: string;
	testimonial?: {
		quote: string;
		name: string;
		handle: string;
		image: string;
	};
};

// PLACEHOLDER — all three projects are dummy content from the Figma
export const projects: Project[] = [
	{
		slug: "project-one",
		name: "Project Name",
		description: "Short description for project goes here",
		category: "Webflow",
		tags: ["React", "Webflow", "Custom animation"],
		images: [
			"/images/project-mockup-set.png",
			"/images/project-laptop-green.png",
			"/images/project-app.png",
		],
		liveUrl: "#",
		codeUrl: "#",
		about: "Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		challenges:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		solutions:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		technologies: [
			"Laravel Blade templates",
			"HTML5, CSS3, modern JavaScript (ES6+)",
			"Webflow (Designer & CMS)",
			"React and TypeScript",
		],
	},
	{
		slug: "project-two",
		name: "Project Name",
		description: "Short description for project goes here",
		category: "React",
		tags: ["React", "Webflow", "Custom animation"],
		images: [
			"/images/project-sunglasses.png",
			"/images/project-mockup-set.png",
			"/images/project-app.png",
			"/images/project-laptop-green.png",
		],
		liveUrl: "#",
		codeUrl: "#",
		about: "Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		challenges:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		solutions:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		technologies: [
			"React and TypeScript",
			"Node.js and Express (fundamentals)",
		],
	},
	{
		slug: "project-three",
		name: "Project Name",
		description: "Short description for project goes here",
		category: "Laravel",
		tags: ["React", "Webflow", "Custom animation"],
		images: [
			"/images/project-app.png",
			"/images/project-sunglasses.png",
			"/images/project-mockup-set.png",
			"/images/project-laptop-green.png",
		],
		liveUrl: "#",
		codeUrl: "#",
		about: "Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		challenges:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		solutions:
			"Short paragraph here for 2-3 rows. Short paragraph here for 2-3 rows.",
		technologies: [
			"PHP with basic Laravel",
			"SQL databases and stored procedures",
		],
	},
];

// 404 page, shown for any address that doesn't exist (including mistyped project links).
export const notFoundPage = {
	title: "Page Not Found",
	body: "This page doesn’t exist or has moved. Check the address, or head back to the home page or the projects.",
	primary: { label: "Back to Home", href: "/" },
	secondary: { label: "View All Projects", href: "/projects" },
};

export const latestProjects = {
	title: "Webflow & Web App Projects",
	cta: "View All Projects",
};

export const projectsPage = {
	// PLACEHOLDER — Figma says "<Heading Here>"
	title: "All Projects",
	intro: "A selection of Webflow builds, Next.js apps and Node.js / NestJS back ends I have shipped, plus some Laravel work.",
	// Projects shown per tab before the "show more" button; each click reveals this many more.
	pageSize: 6,
	showMore: "SHOW MORE",
};

export const about = {
	title: "I Turn Ideas And Designs Into Fast, User-Friendly Interfaces.",
	name: "Mohammad Al Bast:",
	paragraphs: [
		"\u201CI started freelancing in 2021 building Webflow sites, and kept going deeper until I was shipping full-stack applications.",
		"Today I build Webflow sites for marketing teams and TypeScript web apps with React, Next.js, Node.js and NestJS on PostgreSQL, and Laravel when a project needs it. I care about clean structure, honest timelines and code the next person can maintain.\u201D",
	],
	stats: [
		{ value: "5+", label: "Years building for the web" },
		{ value: "10+", label: "Webflow sites delivered" },
		{ value: "10+", label: "Custom-coded apps & sites" },
		{
			value: "100k+",
			label: "Products in the largest catalog I\u2019ve built",
		},
	],
	availability:
		"Open to freelance projects, agency collaborations and full-time roles.",
	details: [
		{ label: "Experience", value: "5+ years, freelancing since 2021" },
		{
			label: "Location",
			value: "Zahlé, Lebanon · available for remote work worldwide",
		},
		{ label: "Role", value: "Full-Stack Web Developer & Webflow Expert" },
		{
			label: "Frontend",
			value: "TypeScript, React, Next.js, Tailwind CSS, shadcn/ui",
		},
		{
			label: "Backend",
			value: "Node.js, NestJS, Express.js, PostgreSQL & SQL, Prisma, MySQL, Laravel",
		},
		{
			label: "Webflow",
			value: "CMS, Client-First, Interactions, GSAP, Finsweet, custom code",
		},
		{
			label: "Education",
			value: "B.E. Computer Engineering, Lebanese International University (2025)",
		},
		{
			label: "AI Workflow",
			value: "Claude Code, custom agent skills, MCP integrations (Webflow, Figma, Notion)",
		},
		{ label: "Languages", value: "Arabic (Native), English (Fluent)" },
	],
};

// The /about page. It also shows `about` (stats, details, availability) and the testimonials.
export const aboutPage = {
	title: "About Me",
	seoTitle: "About Me: Full-Stack & Webflow Developer",
	seoDescription:
		"Mohammad Al Bast, a full-stack web developer and Webflow expert in Zahlé, Lebanon, building Webflow sites and TypeScript web apps since 2021.",
	intro: "I'm Mohammad Al Bast, a full-stack web developer and Webflow expert based in Zahlé, Lebanon. I build Webflow sites that marketing teams can run themselves and TypeScript web applications that hold up, for businesses and agencies in Lebanon, the Gulf, Europe and beyond.",
	journeyTitle: "My Journey",
	journey: [
		{
			period: "2021",
			title: "Freelancing in Webflow",
			body: "I started freelancing by building Webflow sites, learning to structure CMS collections and hand sites over so clients could edit them without breaking the layout.",
		},
		{
			period: "2021 – today",
			title: "From Webflow to full-stack",
			body: "I kept going deeper, from custom code inside Webflow to full applications with React, Next.js, Node.js, NestJS and PostgreSQL, and Laravel when a project calls for it.",
		},
		{
			period: "2025",
			title: "B.E. in Computer Engineering",
			body: "I completed a Bachelor of Engineering in Computer Engineering at Lebanese International University.",
		},
		{
			period: "Today",
			title: "Webflow and full-stack, end to end",
			body: "I build Webflow sites for marketing teams and TypeScript web apps on PostgreSQL, take on white-label work for agencies, and use AI-assisted workflows with Claude Code and MCP integrations to deliver faster without cutting corners.",
		},
	],
	principlesTitle: "How I Work",
	principles: [
		{ title: "Clean structure", body: "Clear class names, organized components and well-modelled data, so the project stays easy to change." },
		{ title: "Honest timelines", body: "A clear quote and a realistic timeline before work starts, and early notice if something changes." },
		{ title: "Code the next person can maintain", body: "Readable TypeScript, documented APIs and handoffs that don't depend on me being around." },
		{ title: "AI-assisted, human-reviewed", body: "Claude Code, custom agent skills and MCP integrations help me move faster, and I review every change before it ships." },
	],
	detailsTitle: "At a Glance",
	servicesTitle: "What I Do",
	viewService: "View",
	// Also used in structured data (Person: alumniOf, knowsLanguage).
	education: { school: "Lebanese International University" },
	languages: ["Arabic", "English"],
	// Link from the home page About section.
	moreLink: "More About Me",
};

// The /contact page. Buttons elsewhere still open the contact dialog; this page holds the same form inline.
export const contactPage = {
	title: "Contact",
	seoTitle: "Hire a Webflow & Full-Stack Developer",
	seoDescription:
		"Contact Mohammad Al Bast about a Webflow site, web app, integration or care plan. Send a few lines or book a 20-minute call. Replies within one working day.",
	intro: "Tell me what you're building, who it's for and when you need it. A few lines are enough, and I reply within one working day.",
	formTitle: "Send a Message",
	detailsTitle: "Other Ways To Reach Me",
	labels: {
		email: "Email",
		phone: "Phone",
		booking: "Call",
		location: "Location",
		localTime: "Local time",
		reply: "Reply time",
		social: "Profiles",
	},
	replyTime: "Within one working day",
	copyEmail: "Copy email address",
	locationNote: "remote worldwide",
	timeZoneNote: "(Beirut time)",
	nextTitle: "What Happens Next",
	next: [
		{ title: "You send a few lines", body: "What you need, who it's for and roughly when. Rough notes are fine." },
		{ title: "I reply within one working day", body: "With questions, first thoughts or a link to book a short call." },
		{ title: "You get a clear quote", body: "Scope, price and an honest timeline before any work starts." },
	],
	faqLink: { label: "Read the FAQ", href: "/#faq" },
};

// Real, permitted testimonials only; `enabled: false` hides the section. One shows as a single card; two or more become a slider.
// `role` is the person's title without a company name (see the rule at the top of this file).
// `image` is an optional photo in /public (e.g. "/images/testimonials/name.jpg"); empty shows their initial.
export const testimonials = {
	enabled: true,
	title: "Testimonials",
	intro: "What clients and colleagues say about working together.",
	items: [
		{
			name: "Hussein B.",
			role: "Digital Strategy & Organic Growth Leader · SEO, AEO, Search & Experience Design",
			quote: "It’s been a pleasure working with Mohammad across multiple web development projects. He’s highly responsive, reliable, and always willing to go the extra mile to deliver quality work. What stands out most is his ability to leverage AI tools and modern technologies to streamline development, solve problems efficiently, and deliver creative solutions.",
			image: "",
		},
		{
			name: "Ali J.",
			role: "Owner",
			quote: "Mohammad gave Reactive Store a website that finally looks as professional as the equipment we sell. Customers can browse our medical and rehabilitation products easily and order straight through WhatsApp, which fits how people here actually buy. He understood our business from day one.",
			image: "",
		},
		{
			name: "Tania I.",
			role: "Graphic Designer · UX/UI Designer",
			quote: "I had the pleasure of collaborating with Mohammad on five projects, and he has consistently proven to be an excellent developer and a great team player. He understands design requirements, responds constructively to feedback, and makes the design-to-development process smooth and efficient. Even under pressure and with tight deadlines, he stays calm, flexible, and solution-oriented.",
			image: "",
		},
	],
};

/**
 * Home page FAQ. Also published as FAQPage structured data (lib/structured-data.ts),
 * so every answer must match what the page shows. Plain text only.
 * Write questions the way people search them; keep answers to two or three sentences.
 */
export const faq = {
	title: "Frequently Asked Questions",
	intro: "Straight answers about hiring a freelance Webflow developer and full-stack engineer. Don't see your question? Ask me directly.",
	askLabel: "Ask a Question",
	items: [
		{
			question: "Are you a freelance web developer in Beirut?",
			answer:
				"I'm based in Zahlé, about an hour from Beirut, and work with businesses and agencies in Beirut, the Beqaa and across Lebanon. I'm happy to meet in person in Beirut for kickoffs and reviews, and the day-to-day work runs remotely, so you get Webflow and full-stack development without the agency overhead.",
		},
		{
			question: "Do you work with clients outside Lebanon?",
			answer:
				"Yes. From Zahlé, I work remotely with businesses and agencies in the UAE, Saudi Arabia, Qatar, Kuwait, Europe and beyond. Lebanon's time zone overlaps most of the working day with the Gulf, so calls and quick fixes happen in your hours.",
		},
		{
			question: "Should my project use Webflow or a custom Next.js build?",
			answer:
				"Webflow is the right fit for marketing sites, landing pages and CMS-driven catalogs that your team wants to edit without a developer. A custom Next.js app with a Node.js or NestJS back end makes sense when you need user accounts, dashboards, complex business logic or your own database. I build both, so I'll recommend whichever suits the project rather than the one I prefer.",
		},
		{
			question: "What technologies do you use for full-stack web applications?",
			answer:
				"TypeScript end to end: React and Next.js on the front, Node.js APIs built with NestJS or Express, and PostgreSQL with Prisma underneath. I add authentication, multi-factor login and role-based access where needed, document APIs with Swagger / OpenAPI, and use Laravel and PHP when an existing project calls for it.",
		},
		{
			question: "Can you build bilingual Arabic and English websites?",
			answer:
				"Yes. Arabic is my native language, and I build bilingual EN / AR sites and apps with proper right-to-left layouts, in both Webflow and Next.js, so the Arabic version reads as naturally as the English one.",
		},
		{
			question: "Do you work with agencies as a white-label Webflow developer?",
			answer:
				"Yes. I build Webflow sites and web apps under your agency's brand, from your Figma or Adobe XD designs, using Client-First structure so your team and your clients can manage the site after handoff.",
		},
		{
			question: "Can you connect my Webflow site to a POS, inventory system or other API?",
			answer:
				"Yes. I build integrations that sync POS and inventory data into Webflow CMS, connect third-party APIs, run bulk CMS imports and automate manual updates, including catalogs with more than 100,000 products.",
		},
		{
			question: "How do pricing and timelines work?",
			answer:
				"Every project is quoted on its scope. Send a few lines about what you need or book a 20-minute call, and I'll come back with a clear quote and an honest timeline before any work starts. I reply within one working day.",
		},
		{
			question: "Do you offer website maintenance after launch?",
			answer:
				"Yes. Monthly care plans cover content and CMS updates, fixes, small features, performance checks and a short report, so you always have a developer on call. I can also take over an existing Webflow site or codebase built by someone else.",
		},
	],
};

export const cta = {
	title: "Ready To Build Something Real?",
	body: "Whether you need a Webflow site your team can run, a full-stack web app, or a second pair of hands on an existing codebase, I'm open to freelance projects and full-time roles. Agencies: I also build white-label, under your brand.",
	button: {
		label: "LET\u2019S TALK",
		href: "mailto:contact@mohammadalbast.com",
	},
};
