import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import {ReactElement} from "react";
import CurvedSection from "@/components/Sections/CurvedSection";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {getProjects} from "@/data/projects";
import Link from "next/link";
import Card from "@/components/ui/Card";

const Projects =(
    {
        params
    }:{
        params:{locale:string}
    }
)=>{
    const translation = useTranslations("projects");
    return(
        <main>
            <HeroSection
                page={translation("page")}
                header={translation("header")}
                description={translation("description")}
            />
            <ProjectsSection translation={translation} locale={params.locale} />
        </main>
    )
}

export default Projects;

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
            <FadeInUpH2 className="text-[3rem] font-[700] text-center md:text-left">
                <span>{translation("section1.header.part1") + " "}</span>
                <span className="text-primary">{translation("section1.header.part2")}</span>
            </FadeInUpH2>
            <FadeInUpDiv className="section-grid">
                {
                    projects.map((project, index)=>(
                        <Link href={`/`} key={index} className="col-span-4">
                            <Card
                                className="cursor-pointer transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
                            >
                                <h3 className="card-title m-0 text-[18px] font-[600]">{project.title}</h3>
                                <p className="m-0">{project.description}</p>
                            </Card>
                        </Link>
                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}