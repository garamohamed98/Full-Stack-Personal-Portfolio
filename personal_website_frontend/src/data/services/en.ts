import {serviceType} from "@/types/service";


export const services_en: serviceType[] = [
    {
        id: 1,
        slug: "full-stack-web-applications",
        title: "Full-Stack Web Applications",
        description: "Delivering high-impact, production-ready features through collaborative engineering.",
        clearDescription:
            "Are you searching for an engineer who can take a task from the backlog and own it from the database to the UI? I specialize in bridging the gap between frontend and backend, reducing the 'hand-off' friction that slows teams down. I focus on writing clean, documented code that fits into your existing architecture, ensuring that the features I build today don't become the technical debt of tomorrow.",
        problems: [
            "Your development velocity has slowed down because your team is missing a versatile 'all-rounder'.",
            "You have a growing backlog of high-priority features but not enough hands to ship them.",
            "Your codebase has become difficult to maintain, making every new update risky and slow.",
            "There is a constant bottleneck between your UI and API development cycles.",
            "You need an engineer who can jump into an existing stack and be productive from day one.",
        ],
        solutions: [
            "Full-stack ownership of features, reducing the need for constant cross-team coordination.",
            "Clean, modular implementation (SOLID) that integrates seamlessly with your current codebase.",
            "Fast, responsive frontends built to match high-fidelity designs with technical precision.",
            "Scalable backend logic that handles business requirements with security and stability.",
            "Self-documented code that any member of your engineering team can easily pick up.",
        ],
        useCases: [
            {
                title: "End-to-End Feature Implementation",
                icon: "package",
                description: "Translating business requirements into functional modules, owning the logic from the database schema to the final UI components.",
            },
            {
                title: "AI Implementation & Integration",
                icon: "brain",
                description: "Enhancing applications with AI capabilities, including LLM integration (OpenAI/Gemini), automated content processing, and intelligent data analysis.",
            },
            {
                title: "Authentication & Identity Management",
                icon: "shield",
                description: "Implementing secure user flows, including JWT/OAuth2 authentication, role-based access control (RBAC), and multi-factor security.",
            },
            {
                title: "Third-Party & API Orchestration",
                icon: "terminal",
                description: "Connecting platforms with external services like Stripe for payments, AWS for storage, or custom RESTful integrations.",
            },
            {
                title: "System Optimization & Refactoring",
                icon: "code-2",
                description: "Modernizing legacy codebases and optimizing database queries to improve performance and ensure long-term scalability.",
            },
            {
                title: "Database Architecture & Optimization",
                icon: "database",
                description: "Designing scalable relational schemas (PostgreSQL) and optimizing complex queries to ensure data integrity and high-speed performance.",
            },
            {
                title: "DevOps & Cloud Deployment",
                icon: "cloud-upload",
                description: "Managing the full deployment lifecycle using Docker containerization and CI/CD pipelines to ensure seamless, automated releases to the cloud.",
            },
        ],
        techsUsed: [
            { title: "Next.js", icon: "nextdotjs" },
            { title: "Spring Boot", icon: "spring" },
            { title: "Django", icon: "django" },
            { title: "TypeScript", icon: "typescript" },
            { title: "JavaScript", icon: "javascript" },
            { title: "PostgreSQL", icon: "postgresql" },
            { title: "Docker", icon: "docker" },
            { title: "Git", icon: "git" },
            {title: "Figma", icon: "figma" },
        ],
        developmentProcesses: [
            {
                title: "1. Vision Alignment & Backlog Refinement",
                description:
                    "Defining or redefining the project vision through collaborative planning. Requirements are broken down into a prioritized backlog of user stories to ensure every cycle focuses on high-impact objectives.",
            },
            {
                title: "2. Technical Design & Architecture",
                description:
                    "Architecting the technical solution by designing database schemas, defining API contracts, and mapping UI flows. This establishes a scalable foundation and technical agreement before development begins.",
            },
            {
                title: "3. Iterative Full-Stack Development",
                description:
                    "Implementing features in 'vertical slices' by developing frontend and backend components in tandem. This approach delivers functional, testable software early and often throughout the cycle.",
            },
            {
                title: "4. Continuous Integration & Deployment",
                description:
                    "Automating code verification and production releases using Docker and CI/CD pipelines. This ensures a reliable release rhythm with minimal risk and eliminates manual deployment overhead.",
            },
            {
                title: "5. Sprint Review & Feedback Loop",
                description:
                    "Analyzing iteration results and gathering stakeholder feedback. These insights are funneled directly back into the refinement stage, closing the loop for continuous product growth and evolution.",
            },
        ],
        techs: ["Next.js", "Spring Boot","Django","Java","Python", "PostgreSQL","HTML","Typescript","javascript", "Tailwind CSS", "Docker"],
    },
    {
        id: 2,
        slug: "frontend-development",
        title: "Frontend Development",
        description: "Building high-performance, responsive user interfaces with technical precision.",
        clearDescription:
            "Are you looking for an engineer who can bridge the gap between design and implementation? I specialize in building fast, accessible, and responsive interfaces that match your high-fidelity mockups exactly. I focus on writing clean, modular UI code that integrates seamlessly with your APIs, ensuring your users have a smooth experience on every device.",
        problems: [
            "Your backend team is shipping APIs, but you're missing a frontend engineer to actually build the features.",
            "Your frontend development has become a bottleneck, leaving your backend team waiting with nothing to connect to.",
            "Designs are sitting in Figma because you don't have the hands to turn them into functional code.",
            "You have a great product, but the UI feels unpolished and 'broken' on mobile devices.",
            "You need a frontend specialist who can jump into your React or Next.js stack and start shipping today.",
        ],
        solutions: [
            "Pixel-perfect implementation of designs using modern frameworks like React and Next.js.",
            "Mobile-first, responsive development that ensures visual consistency across all screen sizes.",
            "Component-driven architecture (atomic design) to promote reusability and speed up development.",
            "Optimization for Core Web Vitals to improve performance, SEO, and user retention.",
            "Clean state management logic that connects efficiently to your existing backend APIs.",
        ],
        useCases: [
            {
                title: "Dynamic Web Applications",
                icon: "layout",
                description: "Building complex, interactive interfaces ranging from data dashboards to feature-rich SaaS platforms.",
            },
            {
                title: "Design System Implementation",
                icon: "palette",
                description: "Translating brand identities into libraries of reusable UI components to ensure consistency across the entire product.",
            },
            {
                title: "E-commerce & Landing Pages",
                icon: "shopping-cart",
                description: "Developing high-conversion, SEO-optimized pages that provide a seamless shopping or onboarding experience.",
            },
            {
                title: "Performance & SEO Optimization",
                icon: "zap",
                description: "Improving load times and accessibility to ensure your application is fast, searchable, and inclusive.",
            },
        ],
        techsUsed: [
            { title: "Next.js", icon: "nextdotjs" },
            { title: "React", icon: "react" },
            { title: "TypeScript", icon: "typescript" },
            { title: "Tailwind CSS", icon: "tailwindcss" },
            { title: "Redux", icon: "redux" },
            { title: "Figma", icon: "figma" },
        ],
        developmentProcesses: [
            {
                title: "1. Vision Alignment & Backlog Refinement",
                description: "Defining or redefining the UI vision through collaborative planning. Requirements are broken down into a prioritized backlog of user stories to ensure the focus remains on high-impact visual features.",
            },
            {
                title: "2. Technical Design & Architecture",
                description: "Architecting the frontend solution by mapping component structures, state logic, and UI flows. This ensures a scalable foundation before the first line of code is written.",
            },
            {
                title: "3. Iterative Frontend Development",
                description: "Implementing UI features in small, functional increments. By focusing on modular components, I deliver testable visual software early and often throughout the cycle.",
            },
            {
                title: "4. Continuous Integration & Deployment",
                description: "Automating code verification and production releases using modern CI/CD pipelines. This ensures a reliable release rhythm that maintains visual stability without manual overhead.",
            },
            {
                title: "5. Sprint Review & Feedback Loop",
                description: "Analyzing the UI results and gathering stakeholder feedback. These insights are funneled directly back into Step 1 to refine the next iteration, closing the loop for continuous product growth.",
            },
        ],
        techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "React Query", "Framer Motion"],
    },
    {
        id: 3,
        slug: "backend-api-engineering",
        title: "Backend & API Engineering",
        description: "Architecting secure, scalable server-side logic and robust API ecosystems.",
        clearDescription:
            "Do you need a stable, secure backbone for your application that can handle high traffic? I specialize in building robust APIs and server-side logic that stay performant under pressure. I focus on clean architecture and data integrity, ensuring that your backend is documented, scalable, and easy for frontend teams to integrate with.",
        problems: [
            "Your frontend team is ready to build, but you're missing a backend engineer to design the APIs.",
            "Your system is a 'black box'—features are delayed because nobody owns the server-side logic.",
            "You have a growing list of business requirements but no one to translate them into secure database logic.",
            "Your frontend developers are wasting time hard-coding data because the backend isn't ready.",
            "You need a backend engineer who can jump into an existing Spring Boot or Django stack immediately.",
        ],
        solutions: [
            "High-performance API development using enterprise-grade frameworks like Spring Boot or Django.",
            "Secure identity management using OAuth2 and JWT to protect your data and user privacy.",
            "Standardized API contracts (OpenAPI/Swagger) that allow frontend teams to work without friction.",
            "Optimized server-side logic designed for high concurrency and system stability.",
            "Clean, testable code following SOLID principles for long-term maintainability.",
        ],
        useCases: [
            {
                title: "Core Feature Implementation",
                icon: "package",
                description: "Developing modular business logic and robust service layers to power your application's core functionality.",
            },
            {
                title: "Authentication & Identity Management",
                icon: "shield",
                description: "Implementing secure user authentication flows, role-based access control (RBAC), and multi-factor security protocols.",
            },
            {
                title: "AI Implementation & Integration",
                icon: "brain",
                description: "Integrating intelligent capabilities like Large Language Models (LLMs), automated data processing, and predictive analysis into your backend.",
            },
            {
                title: "Third-Party & API Orchestration",
                icon: "terminal",
                description: "Connecting your platform with essential external services like Stripe for payments, AWS for storage, or custom RESTful integrations.",
            },
            {
                title: "Real-time Data Processing",
                icon: "refresh-cw",
                description: "Building live systems using WebSockets or message queues for instant updates, notifications, and high-volume data handling.",
            },
            {
                title: "Search & Filtering Systems",
                icon: "search",
                description: "Designing advanced search algorithms and filtering logic to help users find information quickly across large datasets.",
            },
        ],
        techsUsed: [
            { title: "Spring Boot", icon: "spring" },
            { title: "Django", icon: "django" },
            { title: "PostgreSQL", icon: "postgresql" },
            { title: "Java", icon: "java" },
            { title: "Python", icon: "python" },
            { title: "Docker", icon: "docker" },
        ],
        developmentProcesses: [
            {
                title: "1. Vision Alignment & Backlog Refinement",
                description: "Defining or redefining the backend vision through collaborative planning. We break down complex logic into a prioritized backlog to ensure the focus remains on the most critical data flows.",
            },
            {
                title: "2. Technical Design & Architecture",
                description: "Architecting the technical solution by designing database schemas and defining API contracts. This establishes a scalable foundation and technical agreement before development begins.",
            },
            {
                title: "3. Iterative Backend Development",
                description: "Implementing server-side logic in small, modular increments. I deliver functional API endpoints that can be reviewed and tested early in the cycle.",
            },
            {
                title: "4. Continuous Integration & Deployment",
                description: "Automating code verification and production releases using Docker and CI/CD pipelines. This ensures a reliable release rhythm that maintains system stability.",
            },
            {
                title: "5. Sprint Review & Feedback Loop",
                description: "Analyzing the backend performance and gathering stakeholder feedback. These insights are funneled directly back into Step 1 to refine the next iteration.",
            },
        ],
        techs: ["Spring Boot", "Django", "PostgreSQL", "Java", "Python", "GraphQL", "Redis", "Docker"],
    },
    {
        id: 4,
        slug: "database-design-optimization",
        title: "Database Design & Optimization",
        description: "Structuring and tuning data layers for maximum integrity and speed.",
        clearDescription:
            "Scaling a product is difficult when technical bottlenecks slow you down. I help teams ship faster by building clean, reliable database solutions that are easy to maintain and ready for production.",
        problems: [
            "Your backend team is ready to build new features, but no one understands how to structure the database to support them.",
            "Your developers are afraid to touch the database because it’s a 'black box'—one wrong change could crash the whole system.",
            "New features are stuck in the backlog because your current schema is too messy and unoptimized to expand.",
            "Your business is losing users because queries are taking seconds instead of milliseconds, and nobody knows how to fix the performance.",
            "You have a team of great coders, but you're missing a data specialist to ensure your information stays secure, consistent, and scalable.",
        ],
        solutions: [
            "Full ownership of the data architecture, providing your backend team with a clear, documented schema to build upon.",
            "Safe, professional database management that removes the fear of system crashes during updates or migrations.",
            "Advanced query optimization that restores system speed, allowing your team to focus on features instead of fixing lag.",
            "Scalable data modeling that turns your messy 'black box' into a clean, modular foundation for future growth.",
            "Expert data integrity and security implementation, ensuring your most valuable asset is protected and consistent.",
        ],
        useCases: [
            {
                title: "Relational Schema Design",
                icon: "database",
                description: "Designing and refactoring complex relational structures (PostgreSQL) to support scalable business logic.",
            },
            {
                title: "Query Performance Tuning",
                icon: "zap",
                description: "Identifying and fixing slow 'N+1' queries and missing indexes that are bottlenecking your application.",
            },
            {
                title: "Data Migration & Integration",
                icon: "refresh-cw",
                description: "Implementing safe, automated scripts to migrate data between systems or modernize legacy structures.",
            },
            {
                title: "Caching & Read Optimization",
                icon: "activity",
                description: "Setting up Redis layers and read replicas to ensure your data stays available during high-traffic peaks.",
            }
        ],
        techsUsed: [
            { title: "PostgreSQL", icon: "postgresql" },
            { title: "Redis", icon: "redis" },
            { title: "Docker", icon: "docker" },
        ],
        developmentProcesses: [
            {
                title: "1. Vision Alignment & Backlog Refinement",
                description: "Defining or redefining the data vision through collaborative planning. We prioritize the most critical entities to ensure the database supports upcoming business goals.",
            },
            {
                title: "2. Technical Design & Architecture",
                description: "Architecting the relational schema and indexing strategy. This ensures we have a technical agreement on data flow and integrity before any tables are created.",
            },
            {
                title: "3. Iterative Schema Development",
                description: "Implementing changes in small, reversible migrations. I deliver a clean data layer that can be tested and verified incrementally.",
            },
            {
                title: "4. Continuous Verification & Stress Testing",
                description: "Automating schema validation and running performance benchmarks. This ensures a reliable rhythm of data updates without risking production uptime.",
            },
            {
                title: "5. Review & Tuning Loop",
                description: "Analyzing query performance in production and gathering feedback. These insights are funneled back into Step 1 to continuously optimize the system.",
            },
        ],
        techs: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "SQL Optimization", "Prisma", "Hibernate"],
    },
    {
        id: 5,
        slug: "debugging-maintenance",
        title: "Debugging & Maintenance",
        description: "Identifying critical issues and ensuring long-term system stability.",
        clearDescription:
            "Scaling a product is difficult when technical bottlenecks slow you down. I help teams ship faster by identifying and fixing critical bugs to ensure your system is stable and ready for production.",
        problems: [
            "Your system is crashing in production and you don't have the hands to find the root cause.",
            "Your developers are too busy fixing bugs to work on new features, stopping your product's growth.",
            "You're missing critical monitoring—errors are happening but you have no idea why.",
            "You have a legacy codebase that nobody wants to touch because it's too fragile.",
            "You need someone to dive into the 'messy' parts of the code and restore stability immediately.",
        ],
        solutions: [
            "Rapid identification and resolution of production-critical bugs across the full stack.",
            "Implementation of modern logging and monitoring tools (Sentry/ELK) for real-time visibility.",
            "Targeted refactoring of 'fragile' code to improve system stability and long-term health.",
            "Creation of regression test suites to ensure that once a bug is fixed, it stays fixed forever.",
            "Safe dependency updates and platform maintenance to keep your system secure and modern.",
        ],
        useCases: [
            {
                title: "Emergency Bug Fixing",
                icon: "bug",
                description: "Rapidly finding and fixing crashes or errors that stop your users from using the app.",
            },
            {
                title: "System Stabilization",
                icon: "wrench",
                description: "Cleaning up and updating old, messy code so it’s easy to manage and doesn't break when adding new features.",
            }
        ],
        techsUsed: [
            { title: "Next.js", icon: "nextdotjs" },
            { title: "Spring Boot", icon: "spring" },
            { title: "Django", icon: "django" },
            { title: "TypeScript", icon: "typescript" },
            { title: "JavaScript", icon: "javascript" },
            { title: "PostgreSQL", icon: "postgresql" },
            { title: "Docker", icon: "docker" },
            { title: "Git", icon: "git" },
        ],
        developmentProcesses: [
            {
                title: "1. Problem Alignment & Backlog Refinement",
                description: "Defining or redefining the root cause of issues through collaborative analysis. We prioritize the most critical bugs to ensure the system returns to stability quickly.",
            },
            {
                title: "2. Technical Design & Diagnosis",
                description: "Architecting a reproduction environment and diagnostic tools. This ensures we have a technical agreement on the fix before code changes begin.",
            },
            {
                title: "3. Iterative Resolution",
                description: "Implementing targeted fixes in small increments. By handling the root cause specifically, I deliver stable updates that don't introduce new side effects.",
            },
            {
                title: "4. Continuous Verification",
                description: "Automating regression tests using CI/CD. This ensures a reliable rhythm of stability and prevents fixed issues from ever reaching production again.",
            },
            {
                title: "5. Review & System Hardening",
                description: "Analyzing the fix and gathering feedback to prevent similar issues. These insights are funneled back into Step 1 to continuously harden the application.",
            },
        ],
        techs: ["Next.js", "Spring Boot","Django","Java","Python", "PostgreSQL","HTML","Typescript","javascript", "Tailwind CSS", "Docker"],
    }
];