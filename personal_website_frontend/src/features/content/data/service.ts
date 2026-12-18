// Services data, structured like Tunisian agency service pages (MCS, WEBI, Rely Digital):
// tagline -> description -> what is included (label + detail) -> process -> honest limits -> price + timeline.
// Prices in Tunisian dinars (DT). Adjust prices, timelines and guarantees to what you can really deliver.
//
// Fields:
//   tagline       one line, what changes for the client
//   description   what it is and how it is delivered
//   priceIncludes what the starting price covers
//   features      [{ label, text }] what is included
//   process       [{ title, text }] steps of the project (projects only)
//   limits        honest list of what it does not do
//   idealFor      who it is for

export const services = [
    {
        id: "business-website",
        title: "Business Website",
        featured: true,
        badge: "Main offer",
        exact:false,
        price: "1,200",
        unit:"DT",
        priceNote: "Typical project: 1,200 to 3,500 DT. Domain and hosting billed at cost.",
        priceIncludes:
            "5 to 10 pages, custom design, contact form, SSL, basic SEO, 2-hour training",
        timeline: "Online in 2 to 4 weeks",
        tagline:
            "A site that presents your business clearly, so clients find you and contact you.",
        description:
            "A showcase website of pages that presents your business, your services and your contact details.",
        idealFor:
            "Craftsmen, clinics and independent professionals, restaurants, small companies and associations.",
        features: [
            {
                label: "Your content",
                text: "5 to 10 pages, organized around the questions your clients ask.",
            },
            {
                label: "Your brand",
                text: "A design that follows your logo and colors.",
            },
            {
                label: "Your visibility",
                text: "Set up your website and Google presence, so you can appear in local searches.",
            },
            {
                label: "Your mobile visitors",
                text: "Tested on phone, tablet and computer,  with easy access to your contact information.",
            },
            {
                label: "Your independence",
                text: "A training sessions, so you can edit texts and photos without calling a developer.",
            },
            {
                label: "Your peace of mind",
                text: "Domain, hosting and SSL registered in your name, and 1 year of free fixes after launch.",
            },
        ],
        process: [
            { title: "Scope", text: "We define your goals and your pages together (2 to 3 days)." },
            { title: "Mockup", text: "You validate the design before any code is written (about 1 week)." },
            { title: "Build", text: "Pages are developed and your content is added (1 to 2 weeks)." },
            { title: "Test", text: "You review the site on a test link and I make the corrections." },
            { title: "Launch", text: "The site goes live and I train you to manage it." },
        ],
        limits: [
            "Texts and photos come from you, or can be written for an extra fee. Delays most often come from content, so I send you the exact list on day one.",
            "A site gives Google a solid base. Ranking on competitive searches takes weeks or months.",
        ],
        cta: "Get a quote",
    },
    {
        id: "ai-automation",
        title: "AI & Automation",
        featured: false,
        exact:false,
        price: "1,500",
        unit:"DT",
        priceNote:
            "Typical project: 1,500 to 4,000 DT. WhatsApp connection from 800 DT extra. AI usage about 50 to 300 DT per month.",
        priceIncludes:
            "Website chatbot in 3 languages, handover to you, usage cost estimate",
        timeline: "Ready in 2 to 4 weeks, mostly spent gathering your documents",
        tagline:
            "Answer customers at any hour and automate repeated tasks, using your own information.",
        description:
            "Automation and AI solutions that simplify tasks, connect your tools and save time.",
        idealFor:
            "Shops, clinics, agencies and any business that answers the same questions every day or does a lot of manual admin.",
        features: [
            {
                label: "Your workflows",
                text: "Automate repetitive tasks, coordinate processes and simplify everyday operations.",
            },
            {
                label: "Your AI capabilities",
                text: "Integrate intelligent technologies to analyze information, recognize patterns, generate content, make predictions and perform complex tasks.",
            },
            {
                label: "Your efficiency",
                text: "Reduce manual work, minimize errors and save valuable time and resources.",
            },
            {
                label: "Your connections",
                text: "Connect your existing tools, services and systems to create seamless workflows.",
            },
            {
                label: "Your insights",
                text: "Transform business data into actionable insights that support smarter decisions.",
            },
            {
                label: "Your needs",
                text: "Build solutions around your goals, challenges and existing business processes.",
            },
        ],
        process: [
            { title: "Collect", text: "You share your documents, FAQ and tools. This is the longest step, because answer quality depends on it." },
            { title: "Build", text: "I set up the chatbot and the automations." },
            { title: "Test", text: "We test with your real customer questions before going live." },
            { title: "Launch", text: "Go live, then adjust the answers from real conversations." },
        ],
        limits: [
            "It doesn’t invent prices. It only answers from your documents.",
            "It doesn’t replace your team. It handles repeated questions so you can focus on the important ones.",
            "It needs updates. When your offers change, its answers must change too. I can do it monthly or train you.",
            "It doesn’t suit every business. If every answer needs a human diagnosis, I’ll tell you before quoting.",
        ],
        cta: "Request a quote",
    },
    {
        id: "custom-software",
        title: "Custom Software",
        featured: false,
        exact:false,
        price: "3,000",
        unit:"DT",
        priceNote:
            "Typical project: 3,000 to 15,000 DT. Larger platforms quoted individually.",
        priceIncludes:
            "Written scope, fixed price, user accounts, demos at each stage, source code",
        timeline: "From 4 weeks, depending on scope",
        tagline: "Software built around the way your business actually works.",
        description:
            "Custom SaaS platforms, ERP and CRM systems, business management tools and tailored digital products. From startup MVPs to complex business solutions, built around your specific needs.",
        idealFor:
            "Teams replacing Excel, startups building an MVP, and companies with a process no off-the-shelf tool fits.",
        features: [
            {
                label: "Your requirements",
                text: "Turn your ideas, challenges and business needs into practical digital solutions.",
            },
            {
                label: "Your functionality",
                text: "Get the features and capabilities your business needs, built around your specific requirements.",
            },
            {
                label: "Your processes",
                text: "Simplify complex operations and adapt software to the way your business works.",
            },
            {
                label: "Your integrations",
                text: "Connect your solutions with existing tools, services and external systems.",
            },
            {
                label: "Your scalability",
                text: "Build flexible solutions that can evolve as your needs and business grow.",
            },
            {
                label: "Your goals",
                text: "Create reliable digital solutions focused on solving real problems and delivering value.",
            },
        ],
        process: [
            { title: "Discovery", text: "A call and a short workshop to understand your process (2 to 3 days)." },
            { title: "Design", text: "The main screens are drawn and validated before development." },
            { title: "Build", text: "Developed in stages, each ending with a demo." },
            { title: "Test", text: "Your team tries it with real data and I fix what comes up." },
            { title: "Launch", text: "Go live, handover and training." },
        ],
        limits: [
            "Not every idea needs custom software. If a simpler tool fits, I’ll tell you before quoting.",
            "Connections to accounting or payroll software are quoted separately, since each one is different.",
        ],
        cta: "Discuss my project",
    },
];


export const maintenance = [
    {
        id: "essential-care",
        title: "Essential Care",
        featured: false,
        exact: true,
        price: "80",
        unit:"DT / month",
        priceNote: "Hosting and domain billed at cost",
        timeline: "Monthly plan, no long contract",
        tagline: "Your site stays updated, backed up and online.",
        description:
            "A monthly plan for sites that don’t change often but must stay secure and available. It covers the technical checks nobody thinks about until something breaks.",
        idealFor: "Small business sites that just need to stay safe and online.",
        features: [
            {
                label: "Updates",
                text: "Monthly updates of the CMS, plugins and dependencies.",
            },
            {
                label: "Security",
                text: "Security scans, and fixes for known vulnerabilities.",
            },
            {
                label: "Backups",
                text: "Weekly backups, restored on request.",
            },
            {
                label: "Monitoring",
                text: "An alert if the site goes down.",
            },
            {
                label: "SSL",
                text: "Certificate renewed on time, so browsers never show a warning.",
            },
            {
                label: "Support",
                text: "Email support, with a reply within 2 working days.",
            },
        ],
        limits: [
            "Content changes are not included. They are billed per hour, or covered in Growth Care.",
        ],
        cta: "Choose Essential",
    },
    {
        id: "growth-care",
        title: "Growth Care",
        featured: true,
        badge: "Most popular",
        exact: true,
        price: "150",
        unit:"DT / month",
        priceNote: "Hosting and domain renewals included",
        timeline: "Monthly plan, no long contract",
        tagline: "Everything in Essential, plus time for changes and a monthly report.",
        description:
            "For sites that change regularly: new offers, new photos, updated prices. You get hours each month for edits, and a simple report on how your site performs.",
        idealFor:
            "Businesses that update offers regularly and want their site to keep improving.",
        features: [
            {
                label: "Everything in Essential",
                text: "Updates, security, backups, monitoring and SSL.",
            },
            {
                label: "Changes included",
                text: "3 hours per month: texts, photos, prices and new sections.",
            },
            {
                label: "Performance",
                text: "Speed and Google ranking checked every month.",
            },
            {
                label: "Monthly report",
                text: "In plain language: visits, top pages and contact requests.",
            },
            {
                label: "Renewals",
                text: "Domain and hosting renewals handled for you.",
            },
            {
                label: "Support",
                text: "Replies within 24 hours.",
            },
        ],
        limits: [
            "Unused hours don’t roll over. Extra hours are billed separately.",
        ],
        cta: "Choose Growth",
    },
    {
        id: "partner-care",
        title: "Partner Care",
        featured: false,
        exact: true,
        price: "300",
        unit:"DT / month",
        priceNote: "Hosting and domain renewals included",
        timeline: "Monthly plan, no long contract",
        tagline: "A developer on call, with time every month to improve your site.",
        description:
            "For sites and apps that bring in your income. Urgent problems are handled quickly, and each month includes time to build improvements, with a regular check on where to go next.",
        idealFor:
            "Companies whose website, shop or app is a main source of revenue.",
        features: [
            {
                label: "Everything in Growth",
                text: "All the Growth Care services.",
            },
            {
                label: "More changes",
                text: "8 hours per month: new pages, features and improvements.",
            },
            {
                label: "Urgent support",
                text: "Urgent problems handled the same day.",
            },
            {
                label: "Strategy call",
                text: "A call every quarter to plan what to improve next.",
            },
            {
                label: "Data-based ideas",
                text: "Suggestions based on your real visitor data.",
            },
            {
                label: "Monthly report",
                text: "Results and clear next steps.",
            },
        ],
        limits: [
            "Large new features are quoted as separate projects.",
        ],
        cta: "Choose Partner",
    },
];



export const tabs = [
    { id: "services",value:"services", label: "Services", items: services },
    { id: "maintenance",value:"maintenance",  label: "Maintenance", items: maintenance },
];