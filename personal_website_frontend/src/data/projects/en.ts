import {projectType} from "@/types/project";

export const project_en: projectType[] = [
    {
        id: 1,
        slug : "personal_portfolio_nextjs_website",
        title: "Personal Portfolio NextJs Website",
        description:
            "A modern personal portfolio website built with Next.js to showcase my projects, services, and engineering experience.",
        github_url: "link.com/to_github",
        live_url: "link.com/to_real_website",
        project_overview:
            "This portfolio platform represents my professional profile as a full stack engineer and helps clients and recruiters explore my work and technical skills.",
        image_url: "/images/projects/personal-portfolio.png",
        the_problem:
            "Most developer portfolios only display screenshots and technologies without explaining the engineering decisions or project architecture.",
        the_solution:
            "I built a modern portfolio with dedicated project pages, architecture sections, responsive design, and reusable UI components.",
        features: [
            {
                title: "Authentication",
                icon: "shield",
                description: "Implemented secure admin authentication.",
            },
            {
                title: "Dark Mode",
                icon: "moon",
                description: "Added dark and light theme support.",
            },
        ],
        techs: [
            {
                title: "Next.js",
                icon: "nextdotjs",
            },
            {
                title: "TypeScript",
                icon: "typescript",
            },
        ],
        architects: [
            {
                title: "Frontend Architecture",
                description:
                    "Implemented modular frontend architecture with reusable components and feature-based structure.",
                url_image: "/images/projects/personal-portfolio.png",
            },
            {
                title: "Backend Architecture",
                description:
                    "Implemented modular frontend architecture with reusable components and feature-based structure.",
                url_image: "/images/projects/personal-portfolio.png",
            },
        ],
        result: [
            "Fully responsive website",
            "Optimized SEO and performance",
        ],
        future_improvements: [
            "Add blogging section",
            "Integrate AI assistant",
        ],
    },

    {
        id: 2,
        slug : "personal_portfolio_nextjs_website",
        title: "AI Teaching Platform",
        description:
            "An AI-powered learning platform for generating lessons, quizzes, and personalized learning experiences.",
        github_url: "link.com/to_github",
        live_url: "link.com/to_real_website",
        project_overview:
            "The platform helps teachers automate lesson creation and allows students to learn interactively using AI-generated content.",
        image_url: "/images/projects/ai-platform.png",
        the_problem:
            "Teachers spend a large amount of time preparing educational content manually.",
        the_solution:
            "The system uses AI APIs to generate lessons, quizzes, and recommendations automatically.",
        features: [
            {
                title: "AI Lesson Generator",
                icon: "sparkles",
                description: "Generate educational content using AI.",
            },
            {
                title: "Quiz System",
                icon: "brain",
                description: "Interactive quizzes with scoring system.",
            },
        ],
        techs: [
            {
                title: "Angular",
                icon: "angular",
            },
            {
                title: "Spring Boot",
                icon: "spring",
            },
        ],
        architects: [
            {
                title: "AI Service Architecture",
                description:
                    "Integrated external AI APIs using a service layer with retry and fallback mechanisms.",
                url_image: "images/projects/ai-service.png",
            },
        ],
        result: [
            "Reduced lesson creation time",
            "Responsive dashboard for teachers and students",
        ],
        future_improvements: [
            "Add real-time classroom system",
            "Add voice-based AI tutor",
        ],
    },

    {
        id: 3,
        slug : "personal_portfolio_nextjs_website",
        title: "E-Commerce Management Dashboard",
        description:
            "A scalable admin dashboard for managing products, orders, users, and analytics.",
        github_url: "link.com/to_github",
        live_url: "/link.com/to_real_website",
        project_overview:
            "This dashboard allows businesses to manage their online store operations from a centralized platform.",
        image_url: "/images/projects/ecommerce-dashboard.png",
        the_problem:
            "Managing products and orders manually becomes difficult as businesses grow.",
        the_solution:
            "I built a dashboard with analytics, inventory management, and order tracking features.",
        features: [
            {
                title: "Analytics Dashboard",
                icon: "chart",
                description: "Visualize sales and order statistics.",
            },
            {
                title: "Inventory Management",
                icon: "box",
                description: "Track stock and product availability.",
            },
        ],
        techs: [
            {
                title: "React",
                icon: "react",
            },
            {
                title: "Node.js",
                icon: "nodejs",
            },
        ],
        architects: [
            {
                title: "API Architecture",
                description:
                    "Designed REST APIs with pagination, filtering, and authentication middleware.",
                url_image: "images/projects/api-architecture.png",
            },
        ],
        result: [
            "Improved management workflow",
            "Responsive admin experience",
        ],
        future_improvements: [
            "Add payment integrations",
            "Implement real-time notifications",
        ],
    },

    {
        id: 4,
        slug : "personal_portfolio_nextjs_website",
        title: "Real-Time Chat Application",
        description:
            "A real-time messaging platform with authentication, private chats, and notifications.",
        github_url: "/link.com/to_github",
        live_url: "link.com/to_real_website",
        project_overview:
            "Users can communicate instantly through private and group conversations with real-time updates.",
        image_url: "/images/projects/chat-app.png",
        the_problem:
            "Traditional polling-based messaging systems are slow and inefficient.",
        the_solution:
            "Implemented WebSocket-based communication for real-time messaging.",
        features: [
            {
                title: "Real-Time Messaging",
                icon: "message-circle",
                description: "Instant communication using WebSockets.",
            },
            {
                title: "Notifications",
                icon: "bell",
                description: "Push notifications for new messages.",
            },
        ],
        techs: [
            {
                title: "Next.js",
                icon: "nextjs",
            },
            {
                title: "Socket.IO",
                icon: "socketio",
            },
        ],
        architects: [
            {
                title: "WebSocket Architecture",
                description:
                    "Implemented event-driven communication using Socket.IO.",
                url_image: "images/projects/websocket-architecture.png",
            },
        ],
        result: [
            "Low latency communication",
            "Scalable messaging system",
        ],
        future_improvements: [
            "Add voice calls",
            "Add message encryption",
        ],
    },

    {
        id: 5,
        slug : "personal_portfolio_nextjs_website",
        title: "Freelance Booking Platform",
        description:
            "A platform that allows clients to book freelance services and manage appointments online.",
        github_url: "link.com/to_github",
        live_url: "link.com/to_real_website",
        project_overview:
            "The platform simplifies communication between freelancers and clients with booking and scheduling features.",
        image_url: "/images/projects/freelance-platform.png",
        the_problem:
            "Freelancers often manage bookings manually through messaging applications.",
        the_solution:
            "Built an automated booking platform with scheduling and availability management.",
        features: [
            {
                title: "Calendar Scheduling",
                icon: "calendar",
                description: "Clients can schedule appointments online.",
            },
            {
                title: "Service Management",
                icon: "briefcase",
                description: "Freelancers can manage their offered services.",
            },
        ],
        techs: [
            {
                title: "Next.js",
                icon: "nextjs",
            },
            {
                title: "PostgreSQL",
                icon: "postgresql",
            },
        ],
        architects: [
            {
                title: "Database Design",
                description:
                    "Designed relational database schema for bookings, users, and services.",
                url_image: "images/projects/database-schema.png",
            },
        ],
        result: [
            "Simplified booking process",
            "Mobile responsive design",
        ],
        future_improvements: [
            "Add Stripe payments",
            "Add video meeting integration",
        ],
    },

    {
        id: 6,
        slug : "personal_portfolio_nextjs_website",
        title: "Queue Analytics AI System",
        description:
            "An AI system that detects queues and visualizes analytics through a dashboard.",
        github_url: "link.com/to_github",
        live_url: "link.com/to_real_website",
        project_overview:
            "The system captures queue information using computer vision and displays insights in real-time dashboards.",
        image_url: "/images/projects/queue-ai.png",
        the_problem:
            "Businesses struggle to monitor customer waiting times and crowd management.",
        the_solution:
            "Implemented AI-based queue detection integrated with analytics dashboards.",
        features: [
            {
                title: "Queue Detection",
                icon: "camera",
                description: "Detect people queues using AI models.",
            },
            {
                title: "Analytics Dashboard",
                icon: "bar-chart",
                description: "Display waiting times and traffic analytics.",
            },
        ],
        techs: [
            {
                title: "Python",
                icon: "python",
            },
            {
                title: "Django",
                icon: "django",
            },
        ],
        architects: [
            {
                title: "AI Processing Pipeline",
                description:
                    "Designed processing pipeline for video analysis and dashboard synchronization.",
                url_image: "images/projects/ai-pipeline.png",
            },
        ],
        result: [
            "Real-time analytics",
            "Improved queue monitoring",
        ],
        future_improvements: [
            "Add heatmap analytics",
            "Improve AI detection accuracy",
        ],
    },
];