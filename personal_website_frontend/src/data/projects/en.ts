import {projectType} from "@/types/project";

export const project_en: projectType[] = [
    {
        id: 1,
        slug : "personal_portfolio_nextjs",
        title: "Personal Portfolio - NextJs ",
        description:
            "A Next.js personal portfolio website to showcase my profile, services, and projects in a clean and responsive design.",
        live_url: "link.com/to_real_website",
        project_overview:
            "This is a personal portfolio website built to highlight my development skills, services, and projects while providing an easy way for recruiters and clients to connect with me and schedule a meeting. It serves as a central hub for my professional online presence.",
        image_url: "/images/projects/personal-portfolio.png",
        features: [
            {
                title: "Responsive Design",
                icon: "smartphone",
                description: "Fully responsive layout optimized for mobile, tablet, and desktop devices.",
            },
            {
                title: "Projects Showcase",
                icon: "folder",
                description: "Displays selected projects with details, tech stack, and links.",
            },
            {
                title: "Services Section",
                icon: "briefcase",
                description: "Highlights the services I offer as a developer.",
            },
            {
                title: "Multi-Step Booking Form",
                icon: "calendar",
                description: "A guided stepper form that allows users to book a meeting in a simple and structured flow.",
            },
            {
                title: "Email Notifications",
                icon: "mail",
                description: "Automatically sends booking requests and contact messages directly to my email.",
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
            {
                title:"Tailwind CSS",
                icon: "tailwindcss",
            },
            {
                title:"daisy UI",
                icon: "daisy",
            },
            {
                title:"ThreeJs",
                icon: "threedotjs",
            }
        ],
    },
];