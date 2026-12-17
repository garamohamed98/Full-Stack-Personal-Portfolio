
import { projectType } from "@/types/project";

export const project_en: projectType[] = [
    // 1. AI-POWERED TEACHING PLATFORM
    {
        id: 1,
        slug: "ai-powered-teaching-platform",
        tag:"Open source",
        title: "Ai powered teaching platform",
        description:
            "An AI-powered learning platform that adapts to each student's unique learning style, pace, and understanding, turning complex concepts into personalized learning experiences that make mastering courses easier and more engaging.",
        github_url:
            "https://github.com/garamohamed98/ai-powered-teaching-platform",
        project_overview:
            "An AI-powered educational platform built with Spring Boot and Angular, designed around the idea that everyone learns differently. By leveraging Gemini Flash, it adapts to each student's individual needs, understanding, and learning pace to deliver personalized explanations and exercises. Whether a student needs a different perspective on a concept, more practice, or guidance to overcome knowledge gaps, the platform creates an independent learning experience that helps them build understanding, strengthen their skills, and master their courses at their own pace.",
        image_url: "/images/projects/aiteachingplatform/desktop-compressed.png",

        the_problem:
            "Traditional learning often follows a one-size-fits-all approach, delivering the same explanations, exercises, and learning pace to everyone. But students have different levels of understanding, learning abilities, and ways of perceiving information. What makes a concept clear to one student might leave another struggling, making it difficult to overcome knowledge gaps and learn effectively.",

        the_solution:
            "Developed an AI-powered learning platform that puts each student's individual learning needs at the center of the experience. Combining Spring Boot, Angular, and Gemini Flash, it transforms structured course content into personalized explanations and exercises adapted to each learner's understanding. Students can explore concepts from different perspectives, practice at their own pace, identify knowledge gaps, and progressively build a stronger understanding of their courses.",

        features: [
            {
                title: "Course Management",
                icon: "book-open",
                description:
                    "Create and organize personal courses into structured lessons, making it easy to manage learning materials and keep educational content organized.",
            },
            {
                title: "AI Exercise Generation",
                icon: "brain",
                description:
                    "Generate personalized exercises using Gemini Flash, based on one or multiple lessons, with different question formats such as multiple choice and fill-in-the-blank.",
            },
            {
                title: "Interactive Learning Attempts",
                icon: "graduation-cap",
                description:
                    "Start exercise attempts, answer questions, and practice course concepts through interactive activities designed to reinforce understanding.",
            },
            {
                title: "Instant Results & AI Feedback",
                icon: "chart-line",
                description:
                    "Receive exercise scores, answer corrections, and AI-generated feedback to understand mistakes, clarify difficult concepts, and improve your knowledge.",
            },
            {
                title: "Learning History",
                icon: "history",
                description:
                    "Keep track of previous exercise attempts, results, and feedback, allowing students to review their learning journey and monitor their progress.",
            },
            {
                title: "Authentication & Personalization",
                icon: "shield-check",
                description:
                    "Secure authentication with Auth0 ensures every student has a private learning space with their own courses, exercises, attempts, and learning history.",
            },
        ],

        techs: [
            { title: "Spring Boot", icon: "springboot", prefix: "simple-icons" },
            { title: "Angular", icon: "angular", prefix: "simple-icons" },
            { title: "PostgreSQL", icon: "postgresql", prefix: "simple-icons" },
            { title: "PrimeNG", icon: "primeng", prefix: "simple-icons" },
            { title: "Gemini Flash", icon: "googlegemini", prefix: "simple-icons" },
            { title: "Redis", icon: "redis", prefix: "simple-icons" },
            { title: "MapStruct", icon: "workflow", prefix: "lucide" },
            { title: "Testcontainers", icon: "box", prefix: "lucide" },
            { title: "OAuth2", icon: "key-round", prefix: "lucide" },
            { title: "Docker", icon: "docker", prefix: "simple-icons" },
            { title: "Maven", icon: "apachemaven", prefix: "simple-icons" },
            { title: "JUnit", icon: "junit5", prefix: "simple-icons" },
            { title: "Mockito", icon: "flask-conical", prefix: "lucide" },
            { title: "Jasmine", icon: "jasmine", prefix: "simple-icons" },
            { title: "Karma", icon: "zap", prefix: "simple-icons" },
        ],

        architects: [
            {
                title: "System overview",
                description:
                    "The platform follows a client-server architecture. An Angular frontend provides the user, course, and exercise features and communicates with a Spring Boot REST API. The backend handles authentication, courses, exercises, and the AI features, stores its data in a PostgreSQL database, and calls the external Google Gemini API to generate AI content.",
                url_image: "/images/projects/aiteachingplatform/general-architecture.svg",
            },
            {
                title: "Use cases",
                description:
                    "A user can manage courses, create and organize the lessons of each course, and manage exercises linked to one or many lessons. Exercises can also be generated with AI for a course, based on one or many of its lessons. Users can then start an exercise attempt and consult its result, which includes AI-generated feedback.",
                url_image: "/images/projects/aiteachingplatform/use-case-diagram.svg",
            },
        ],

        result: [
            "Developed a full-stack AI-powered learning platform using Spring Boot and Angular.",
            "Implemented course management with structured courses and individual lessons.",
            "Integrated Gemini Flash to generate exercises from one or multiple lessons, supporting different question formats.",
            "Implemented interactive exercise attempts with automatic scoring, answer evaluation, and AI-generated feedback.",
            "Integrated Auth0 authentication, ensuring each user has independent courses, exercises, and learning history.",
            "Established backend and frontend testing infrastructure using JUnit, Mockito, Testcontainers, Jasmine, and Karma.",
        ],

        future_improvements: [
            "Introduce adaptive learning paths that evolve according to each student's performance and understanding.",
            "Expand exercise formats and difficulty levels to support different learning needs.",
            "Generate personalized explanations that approach difficult concepts from different perspectives.",
            "Introduce detailed learning analytics to visualize progress, identify recurring difficulties, and track knowledge development.",
            "Improve AI personalization by leveraging historical attempts, mistakes, and learning patterns.",
        ],

        demo_url:
            "/images/projects/aiteachingplatform/aiteaching-demo.mp4",
    },

    // 2. SPACE AGENT - 3D EXPLORATION
    {
        id: 2,
        slug: "nasa-space-agent-3d-exploration",
        title: "Space Agent 3D exploration (Real NASA data)",
        description:
            "An interactive 3D space exploration platform that uses real NASA data to explore exoplanets, with an AI companion that helps users discover and learn about each planet.",
        live_url:
            "https://v0-agentic-3d-space-exploration-ham.vercel.app/",
        github_url:
            "https://github.com/garamohamed98/spaice-agentic-3d-exploration",
        project_overview:
            "An interactive space exploration experience combining Three.js 3D visualization, real NASA astronomical data, and AI integration. The platform allows users to explore exoplanets in a 3D environment and interact with an AI companion to discover information about the planets.",

        image_url: "/images/projects/spaceagent/desktop-compressed.png",

        the_problem:
            "Astronomical information is often presented through scientific databases and technical interfaces that can be difficult for non-specialists to explore and understand. Discovering exoplanets through traditional data representations does not always provide an engaging or intuitive learning experience.",

        the_solution:
            "Created an interactive 3D space exploration platform that combines real NASA data with Three.js visualization and an AI companion. Users can explore exoplanets in a simulated environment and interact with an AI assistant to discover information and learn more about astronomical objects.",

        features: [
            {
                title: "3D Space Exploration",
                icon: "orbit",
                description:
                    "Provides an interactive 3D environment for exploring exoplanets and discovering astronomical objects.",
            },
            {
                title: "Real NASA Data",
                icon: "database",
                description:
                    "Integrates real astronomical information from NASA data sources to enrich the exploration experience.",
            },
            {
                title: "AI Space Companion",
                icon: "bot",
                description:
                    "Provides an AI assistant that helps users discover and understand information about exoplanets.",
            },
            {
                title: "Interactive Visualization",
                icon: "globe",
                description:
                    "Uses Three.js to create an immersive and interactive 3D space exploration experience.",
            },
        ],

        techs: [
            { title: "Three.js", icon: "threedotjs", prefix: "simple-icons" },
            { title: "JavaScript", icon: "javascript", prefix: "simple-icons" },
            { title: "Python", icon: "python", prefix: "simple-icons" },
            { title: "HTML", icon: "html5", prefix: "simple-icons" },
            { title: "CSS", icon: "css", prefix: "simple-icons" },
            { title: "LLM Integration", icon: "brain", prefix: "lucide" },
            { title: "NASA API", icon: "nasa", prefix: "simple-icons" },
        ],

        architects: [
            {
                title: "System overview",
                description:
                    "The web application is built with HTML, CSS, and Three.js. A Python pipeline prepares the NASA data and produces JSON data split into clusters, which Three.js renders based on the camera position. Users can click on a planet, and its data is sent to an AI companion that provides more information about it. The code of the project was generated with the help of an LLM.",
                url_image: "/images/projects/spaceagent/general-architecture.svg",
            },
            {
                title: "Data pipeline",
                description:
                    "A Python pipeline prepares the data in six steps. It downloads the data from the NASA API, calculates the 3D position of each planet from its orbital parameters and exports the result to JSON, then splits the data into clusters and enriches it. Distances and characteristics are corrected using NASA_SOLAR_SYSTEM_ANALYSIS. Finally, Solar System coordinates are converted from Sun-centered to Earth-centered, so planets and exoplanets share the same coordinate system.",
                url_image: "/images/projects/spaceagent/data-pipeline.svg",
            },
        ],

        demo_url: "/images/projects/spaceagent/space-demo.mp4",
    },

    // 3. LINGARE MAHDIA - BOOKING PLATFORM
    {
        id: 3,
        tag: "Freelance",
        slug: "lingare-mahdia-booking-platform",
        title: "Lingare Mahdia – Hub & Space Booking Platform",
        description:
            "A web platform showcasing Lingare Mahdia and its spaces, allowing users to explore facilities and easily book coworking areas, meeting rooms, and event spaces.",
        live_url: "https://lingaremahdia.netlify.app/",

        project_overview:
            "A freelance web development project for Lingare Mahdia, a social innovation hub in Mahdia. The platform combines an institutional website with a structured booking experience, allowing visitors to discover the hub's facilities and submit reservation requests for coworking spaces, meeting rooms, training rooms, and event areas.",

        image_url: "/images/projects/lingare/desktop-reservation-compressed.png",

        the_problem:
            "Visitors interested in using Lingare Mahdia's facilities need a clear way to discover the different spaces and understand their booking possibilities. Managing reservations also requires collecting structured information about activities, selected spaces, dates, schedules, participants, and equipment requirements.",

        the_solution:
            "Developed a web platform that combines a presentation website with a flexible reservation builder. Visitors can explore the hub's facilities, select their activity, choose between different booking modes, configure spaces and schedules, specify participant numbers and equipment requirements, and provide their contact information.",

        features: [
            {
                title: "Hub Presentation",
                icon: "building-2",
                description:
                    "Presents Lingare Mahdia, its mission, activities, facilities, and available spaces.",
            },
            {
                title: "Advanced Booking System",
                icon: "calendar-days",
                description:
                    "Provides a multi-step booking experience for reserving spaces, sessions, and services based on different activities and requirements.",
            },
            {
                title: "User Authentication & Booking History",
                icon: "user-round",
                description:
                    "Allows users to authenticate, manage their bookings, and access their personal booking history.",
            },
            {
                title: "Admin Dashboard",
                icon: "layout-dashboard",
                description:
                    "Enables administrators to manage platform content, oversee booking requests, and handle customer reservations.",
            },
            {
                title: "Email Notifications",
                icon: "mail",
                description:
                    "Keeps users informed through email notifications about booking requests and reservation updates.",
            },
        ],

        techs: [
            { title: "Next.js", icon: "nextdotjs", prefix: "simple-icons" },
            { title: "TypeScript", icon: "typescript", prefix: "simple-icons" },
            { title: "PostgreSQL", icon: "postgresql", prefix: "simple-icons" },
            { title: "Prisma", icon: "prisma", prefix: "simple-icons" },
            { title: "Better Auth", icon: "betterauth", prefix: "simple-icons" },
            { title: "Shadcn UI", icon: "shadcnui", prefix: "simple-icons" },
            { title: "Zod", icon: "zod", prefix: "simple-icons" },
            { title: "Tailwind CSS", icon: "tailwindcss", prefix: "simple-icons" },
            { title: "Vitest", icon: "vitest", prefix: "simple-icons" },
            { title: "Playwright", icon: "playwright", prefix: "simple-icons" },
            { title: "CI/CD", icon: "git-branch", prefix: "lucide" },
            { title: "Netlify", icon: "netlify", prefix: "simple-icons" },
            { title: "Neon", icon: "neon", prefix: "simple-icons" },
        ],

        architects: [
            {
                title: "System overview",
                description:
                    "The platform is a full-stack Next.js application built with Prisma and PostgreSQL. The code is split into three modules, booking, content, and user, designed with high cohesion and loose coupling so that each module groups its own responsibilities and can evolve independently. Prisma handles database access with optimized queries for better performance, and the relational PostgreSQL structure gives the booking flow the flexibility it needs.",
                url_image: "/images/projects/lingare/lingare-architecture.svg",
            },
        ],

        result: [
            "Developed a freelance web platform for Lingare Mahdia, a social innovation and coworking hub.",
            "Created an institutional presentation showcasing the hub, its activities, facilities, and available spaces.",
            "Built a structured booking system supporting full-venue, full-space, and per-seat reservations.",
            "Implemented configurable booking options, including dates, time slots, participant numbers, equipment, and additional requirements.",
            "Designed the platform to bring together space reservations and the activities of Lingare's community.",
        ],

        future_improvements: [
            "Implement multilingual support with French, English, and Arabic interfaces.",
            "Develop an events management module where users can publish events, discover upcoming activities at Lingare, and register to participate.",
            "Integrate real-time messaging between users and administrators to simplify inquiries, booking discussions, and support.",
            "Build an availability management system with a shared calendar to prevent conflicting reservations.",
            "Introduce online payments and automated booking confirmations with email notifications.",
            "Create community profiles where members can showcase their projects, skills, and initiatives.",
            "Add an opportunities board featuring workshops, training programs, calls for projects, and entrepreneurship opportunities.",
            "Develop analytics and reporting tools to help administrators monitor bookings, event participation, and platform activity.",
        ],

        demo_url: "/images/projects/lingare/lingare-demo.mp4",
    },


// CINÉALPHA MAHDIA - CINEMA TICKET BOOKING PLATFORM
    {
        id: 4,
        tag: "Freelance",
        slug: "cinealpha-cinema-ticket-booking-platform",
        title: "CinéAlpha – Cinema Ticket Booking Platform",
        description:
            "A cinema ticketing platform that allows moviegoers to explore movies, discover screening schedules, select seats, and manage their reservations through an interactive booking experience.",
        live_url: "https://cinealphamahdia.netlify.app/",

        project_overview:
            "A freelance web development project for CinéAlpha, a cinema in Mahdia, Tunisia. The platform provides a digital experience for discovering movies and booking cinema tickets. It combines movie listings, screening schedules, interactive seat selection, secure user accounts, and reservation management with an administrative interface for monitoring bookings and revenue.",

        image_url: "/images/projects/cinealphamahdia/desktop-reservation-compressed.png",

        the_problem:
            "Cinema customers need a convenient way to discover currently showing movies, check screening schedules, and reserve their preferred seats. At the same time, managing seat availability and reservations requires reliable data handling to prevent conflicting bookings, especially when multiple customers attempt to reserve the same seats.",

        the_solution:
            "Developed a full-stack cinema booking platform with movie discovery, screening information, and an interactive reservation workflow. Implemented secure authentication and role-based access control, real-time seat availability, and transaction-based reservation handling to prevent double bookings. Administrators can monitor reservation activity and access booking and revenue insights.",

        features: [
            {
                title: "Movie Discovery",
                icon: "clapperboard",
                description:
                    "Allows visitors to explore the movie catalog through search, filtering, sorting, and pagination.",
            },
            {
                title: "Screening & Seat Booking",
                icon: "armchair",
                description:
                    "Combines screening schedules with an interactive seat-selection interface, allowing customers to choose available sessions and reserve their preferred seats.",
            },
            {
                title: "Multilingual Interface",
                icon: "languages",
                description:
                    "Provides a localized experience with support for multiple languages, making the platform accessible to a wider audience.",
            },
            {
                title: "Authentication & Authorization",
                icon: "shield-check",
                description:
                    "Implements secure user authentication and role-based access control for customer accounts and administrative operations.",
            },
            {
                title: "Reservation Management",
                icon: "ticket",
                description:
                    "Handles ticket reservations, seat allocation, booking tracking, and cancellation.",
            },
            {
                title: "Admin Dashboard",
                icon: "layout-dashboard",
                description:
                    "Provides administrative tools for managing movies, screenings, reservations, and cinema activity.",
            },
            ],

        techs: [
            { title: "Next.js", icon: "nextdotjs", prefix: "simple-icons" },
            { title: "TypeScript", icon: "typescript", prefix: "simple-icons" },
            { title: "PostgreSQL", icon: "postgresql", prefix: "simple-icons" },
            { title: "Prisma", icon: "prisma", prefix: "simple-icons" },
            { title: "Better Auth", icon: "betterauth", prefix: "simple-icons" },
            { title: "Shadcn UI", icon: "shadcnui", prefix: "simple-icons" },
            { title: "Zod", icon: "zod", prefix: "simple-icons" },
            { title: "Tailwind CSS", icon: "tailwindcss", prefix: "simple-icons" },
            { title: "Vitest", icon: "vitest", prefix: "simple-icons" },
            { title: "Playwright", icon: "playwright", prefix: "simple-icons" },
            { title: "CI/CD", icon: "git-branch", prefix: "lucide" },
            { title: "Netlify", icon: "netlify", prefix: "simple-icons" },
            { title: "Neon", icon: "neon", prefix: "simple-icons" },
        ],

        architects: [
            {
                title: "System overview",
                description:
                    "The platform is a full-stack Next.js application built with Prisma and PostgreSQL. The code is split into movies, booking, and user modules, designed with high cohesion and loose coupling. Admins manage movies and tickets, while users book tickets by choosing the seat, price, and time. Prisma handles database access, and the relational PostgreSQL structure keeps the booking flow flexible.",
                url_image: "/images/projects/cinealphamahdia/cinema-architecture.svg",
            },
        ],

        result: [
            "Developed a full-stack cinema ticket booking platform for CinéAlpha Mahdia.",
            "Implemented movie discovery with search, filtering, sorting, and pagination.",
            "Built an interactive seat reservation experience with real-time seat availability.",
            "Implemented secure authentication, authorization, and role-based access control.",
            "Designed a complete reservation lifecycle supporting booking creation, tracking, and cancellation.",
            "Prevented conflicting reservations through database constraints and concurrency handling.",
            "Developed administrative analytics for monitoring reservations and revenue.",
            "Deployed the application using Netlify and Neon PostgreSQL.",
        ],

        future_improvements: [
            "Integrate online payment processing to allow customers to purchase tickets directly through the platform.",
            "Generate digital tickets with unique QR codes for faster ticket verification at the cinema.",
            "Implement automated email notifications for booking confirmations, cancellations, and upcoming screenings.",
            "Develop a more comprehensive cinema management module for managing movies, screening schedules, and auditorium configurations.",
            "Introduce promotional codes, discounts, and loyalty rewards for returning customers.",
            "Add personalized movie recommendations based on customer preferences and booking history.",
            "Provide advanced analytics covering movie popularity, seat occupancy, and screening performance.",
        ],

        demo_url: "/images/projects/cinealphamahdia/cinealpha-demo.mp4",
    },

];
