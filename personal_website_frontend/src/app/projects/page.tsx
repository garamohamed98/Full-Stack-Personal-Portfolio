import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import React, {ReactElement} from "react";
import CurvedSection from "@/components/Sections/CurvedSection";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {getProjects} from "@/data/projects";
import ProjectSummaryCard from "@/features/content/components/ProjectSummaryCard";
import FeatureCarousel from "@/components/ui/FeatureCarousel";
import StarsBackground from "@/components/ui/StarsBackground";

const Projects =(
)=>{
    const translation = useTranslations("projects");
    return(
        <main>
            <HeaderSection translation={translation}/>
            <ProjectsSection translation={translation} locale={"en"} />
        </main>
    )
}

export default Projects;

const HeaderSection = (
    {
        translation,
    }:
    {
        translation:ReturnType<typeof useTranslations>;
    }
)=>{
    return(
        <section className="relative hero-padding flex flex-col  text-neutral-content items-center section-padding text-center" >
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
            <h1 className="text-4xl font-bold md:text-6xl tracking-tight ">
                <span>
                    {translation("header.part1") + " "}
                  </span>
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("header.part2")}
                  </span>
            </h1>
            <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8">
                {translation("description")}
            </p>
        </section>
    )
}

const ProjectsSection = (
    {
        translation,
        locale
    }:
    {
        translation:ReturnType<typeof useTranslations>;
        locale:string;
    }
): ReactElement =>{

    const projects = getProjects(locale);

    return (
        <CurvedSection className="section-padding flex flex-col gap-5">
            <h2 className="text-[3rem] font-[700] text-center md:text-left">
                <span>{translation("section1.header.part1") + " "}</span>
                <span className="text-primary">{translation("section1.header.part2")}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {
                    projects.map((project, index)=>(
                        <ProjectSummaryCard project={project} key={index} className="col-span-1" />
                    ))
                }
            </div>
        </CurvedSection>
    )
}