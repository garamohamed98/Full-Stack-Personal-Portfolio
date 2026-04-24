import {serviceType} from "@/types/service";


export const services_en: serviceType[] = [
    {
        id: 1,
        slug: "full-stack-web-applications",
        title: "Full-Stack Web Applications",
        description:
            "Build complete web applications from backend architecture to modern frontend interfaces.",
        clearDescription:
        "Full-stack web application development means building the entire web application from start to finish. This includes everything users see and interact with on the website (the interface and user experience), as well as the systems behind the scenes that make the application work, such as the server, database, and application logic. I develop both parts together to ensure the application is reliable, secure, and easy to maintain. Whether you need a custom dashboard, a platform for managing users and data, or a complete online product, I can design and build a complete solution that works smoothly and can grow as your business grows.\n",
        problems:[
            "No centralized system to manage business data",
            "Manual work slowing down daily operations",
            "No online platform for customers or users",
            "Difficult to scale business processes",
            "Lack of automation and integrations"
        ],
        solutions:[
            "Custom full-stack web applications built for your business",
            "Centralized dashboards to manage everything in one place",
            "Automation of repetitive tasks and workflows",
            "Secure backend systems with databases and APIs",
            "Scalable architecture that grows with your business",
            "Clean, responsive frontend interfaces for users"
        ],
        useCases:[
            {
                title:"E-commerce Platforms",
                icon:"cart",
                description:"Complete online stores with product management, shopping cart, secure checkout, and admin dashboard to manage orders and inventory."
            },
            {
                title:"Business Dashboards",
                icon:"dashboard",
                description:"Custom dashboards to visualize data, track performance, and manage business operations in real time with clear analytics and insights."
            },
            {
                title:"Booking & Appointment Systems",
                icon:"calendar",
                description:"Automated scheduling platforms for services, allowing users to book, manage, and track appointments easily."
            },
            {
                title:"Customer Management Systems (CRM)",
                icon:"users",
                description:"Tools to manage customers, leads, and interactions in one place to improve organization and sales efficiency."
            },
            {
                title:"Internal Business Tools",
                icon:"tool",
                description:"Custom systems that replace spreadsheets and manual processes with automated workflows tailored to your business needs."
            },
            {
                title:"Authentication & User Management Systems",
                icon:"shield",
                description:"Secure login systems with roles, permissions, and user profiles for platforms that require controlled access."
            },
            {
                title:"SaaS & Web Platforms",
                icon:"cloud",
                description:"Scalable web applications where users can register, use features online, and manage their accounts through a subscription-based model."
            },
        ],
        techsUsed:[
            {
            title: "Next.js",
            icon: "nextdotjs"
            },
            {
                title: "Spring",
                icon:"spring"
            },
            {
                title:"Django",
                icon: "django"
            },
            {
                title: "CSS",
                icon: "css"
            },
            {
                title: "HTML",
                icon: "html"
            },
            {
                title:"Typescript",
                icon:"typescript"
            },
            {
                title:"JavaScript",
                icon:"javascript"
            }
           ],
        developmentProcesses:[
            {
                title:"Discovery & Requirements",
                description:"We start by understanding your business, goals, and technical needs. This includes defining the core features, user roles, and the overall scope of the web application."
            },
            {
                title:"Planning & Architecture",
                description:"Next, we design the structure of the application, including the system architecture, database models, and API structure to ensure the platform is scalable and efficient."
            },
            {
                title:"UI & Frontend Development",
                description:"We build a clean, responsive user interface that provides a smooth experience across devices, ensuring users can interact with the platform easily."
            },
            {
                title:"Backend Development",
                description:"The server-side logic, APIs, and database systems are implemented to power the application, handle data securely, and manage all business processes."
            },
            {
                title:"Testing & Optimization",
                description:"Before launch, the application is tested for performance, security, and reliability to ensure everything works smoothly."
            },
            {
                title:"Deployment & Launch",
                description:"Finally, the web application is deployed to a production environment, making it accessible to users while ensuring stability and scalability."
            },
        ],
        theHelp: [
            "SaaS platforms",
            "Internal business tools",
            "Community or social platforms",
            "Dashboards and admin panels",
            "Custom web applications",
        ],
        serviceIncludes: [
            "Backend API development",
            "Database architecture",
            "Authentication systems",
            "Frontend application",
            "Deployment setup",
        ],
        techs: ["Next.js", "Spring Boot", "PostgreSQL", "Tailwind CSS", "Docker"],
    },
    {
        id: 2,
        slug: "saas-application-development",
        title: "SaaS Application Development",
        description:
            "Build subscription-based software products with multi-tenancy, billing, and user management.",
        clearDescription:
            "I build production-ready SaaS platforms from the ground up. This includes subscription billing, tenant isolation, user onboarding, and the admin dashboards you need to manage your product and customers.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Subscription-based web products",
            "B2B software for multiple clients",
            "White-label platforms",
            "Monetized indie tools",
            "Multi-tenant applications",
        ],
        serviceIncludes: [
            "Multi-tenant architecture",
            "Subscription and billing integration",
            "User onboarding and account management",
            "Admin and analytics dashboard",
            "Email notifications",
            "Scalable deployment setup",
        ],
        techs: ["Next.js", "Spring Boot", "PostgreSQL", "Redux", "Docker", "REST API"],
    },
    {
        id: 3,
        slug:"e-commerce-store-development",
        title: "E-Commerce Store Development",
        description:
            "Build fast, modern online stores with product management, cart, payments, and an admin panel.",
        clearDescription:
            "I design and develop complete e-commerce experiences tailored to your brand. From product catalogs and checkout flows to order management and payment integrations, I deliver everything you need to start selling online.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Online stores for physical or digital products",
            "Custom storefronts beyond generic templates",
            "Multi-vendor marketplaces",
            "Businesses migrating from outdated platforms",
            "Brands needing a unique shopping experience",
        ],
        serviceIncludes: [
            "Product catalog and inventory management",
            "Shopping cart and checkout flow",
            "Payment gateway integration",
            "Order tracking and customer accounts",
            "Admin dashboard",
            "SEO and performance optimization",
        ],
        techs: ["Next.js", "React", "PostgreSQL", "REST API", "Tailwind CSS", "Docker"],
    },
    {
        id: 4,
        slug:"api-design-&-development",
        title: "API Design & Development",
        description:
            "Design and build robust REST or GraphQL APIs and integrate third-party services into your product.",
        clearDescription:
            "I design and build clean, well-documented APIs that power your frontend, mobile app, or third-party integrations. Whether you need a new backend layer or want to connect existing services, I deliver secure and reliable APIs built to scale.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Frontends that need a backend",
            "Mobile apps requiring an API layer",
            "Third-party service integrations",
            "Data exchange between platforms",
            "Microservices architecture",
        ],
        serviceIncludes: [
            "REST or GraphQL API design",
            "Authentication and authorization",
            "Third-party service integrations",
            "Rate limiting and error handling",
            "API documentation",
            "Testing and deployment",
        ],
        techs: ["Spring Boot", "Java", "GraphQL", "REST API", "PostgreSQL", "Docker"],
    },
    {
        id: 5,
        slug:"website-redesign",
        title: "Website Redesign",
        description:
            "Modernize your existing website with a new UI, improved performance, and full responsiveness.",
        clearDescription:
            "I take outdated or underperforming websites and transform them into fast, modern, and visually polished experiences. Every redesign focuses on performance, accessibility, and making a strong first impression on any device.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Businesses with an outdated website",
            "Sites with poor mobile experience",
            "Brands that have outgrown their original design",
            "Companies losing users due to slow load times",
            "Anyone whose site looks unprofessional",
        ],
        serviceIncludes: [
            "Full UI/UX overhaul",
            "Mobile-first responsive design",
            "Performance optimization",
            "SEO improvements",
            "Accessibility compliance",
            "Content migration",
        ],
        techs: ["Next.js", "React", "Tailwind CSS", "Figma", "Three.js", "TypeScript"],
    },
    {
        id: 6,
        slug:"custom-automations-&-tools",
        title: "Custom Automations & Tools",
        description:
            "Automate repetitive workflows and build purpose-built tools tailored to how your business actually works.",
        clearDescription:
            "I build custom automations and internal tools that eliminate manual work and fill the gaps no off-the-shelf software covers. From event-triggered workflows and scheduled jobs to internal dashboards and data processors, I deliver solutions designed around your exact needs.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Teams wasting time on manual or repetitive tasks",
            "Businesses that need tools to connect their existing platforms",
            "Companies that need internal dashboards or data processors",
            "Workflows that need to trigger automatically on events or schedules",
            "Operations that need to scale without adding more headcount",
        ],
        serviceIncludes: [
            "Workflow design and mapping",
            "Third-party tool and API integrations",
            "Trigger-based and scheduled automation",
            "Internal dashboards and data processors",
            "Error handling and monitoring",
            "Documentation and maintenance guide",
        ],
        techs: ["Python", "Django", "JavaScript", "TypeScript", "REST API", "Docker"],
    },
    {
        id: 7,
        slug:"ui-ux-design-&-development",
        title: "UI/UX Design & Development",
        description:
            "Design and build polished, user-centered interfaces — from first wireframe to fully coded and deployed.",
        clearDescription:
            "I handle the full design-to-development pipeline. Starting from wireframes and user flow mapping in Figma, I translate every design decision into a clean, responsive, and performant frontend. You get a product that looks great and works flawlessly.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Founders who want design and development from one person",
            "Products that need a consistent design system and coded components",
            "Teams that want to go from idea to working UI without gaps between design and dev",
            "Businesses that want a professional, modern look and feel",
            "Projects where the UI is a core part of the product value",
        ],
        serviceIncludes: [
            "Wireframes and user flow mapping",
            "High-fidelity UI design in Figma",
            "Responsive frontend development",
            "Design system and reusable component library",
            "Animations and micro-interactions",
            "Cross-browser and accessibility testing",
        ],
        techs: ["Figma", "Next.js", "React", "Tailwind CSS", "TypeScript", "Three.js"],
    },
    {
        id: 8,
        slug:"maintenance-&-support",
        title: "Maintenance & Support",
        description:
            "Ongoing bug fixes, feature additions, and performance monitoring for your live product.",
        clearDescription:
            "I offer retainer-based support for existing applications. Whether you need regular feature additions, security patches, or the peace of mind of having a developer on call, I keep your product healthy and moving forward.",
        problems:[],
        solutions:[],
        useCases:[],
        techsUsed:[],
        developmentProcesses:[],
        theHelp: [
            "Live products that need ongoing development",
            "Teams between hires needing a temporary technical partner",
            "Founders who want to hand off maintenance",
            "Apps built by someone else needing a new caretaker",
            "Products that need regular updates and monitoring",
        ],
        serviceIncludes: [
            "Bug fixes and patches",
            "Performance monitoring",
            "Security and dependency updates",
            "Feature additions",
            "Code review and refactoring",
            "Priority response support",
        ],
        techs: ["Spring Boot", "Next.js", "PostgreSQL", "Docker", "Java", "TypeScript"],
    },
];