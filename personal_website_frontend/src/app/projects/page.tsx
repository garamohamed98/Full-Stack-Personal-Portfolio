import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import {ReactElement} from "react";
import CurvedSection from "@/components/Sections/CurvedSection";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {getProjects} from "@/data/projects";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";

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

                            <Card
                                key={index}
                                className="col-span-4  transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
                            >
                                <Link href={`/projects/${project.slug}`} className="flex flex-col gap-2 cursor-pointer">
                                {project.image_url && (
                                    <>
                                        <div className="relative w-full h-40">
                                            <Image src={project.image_url} alt="personal-portfolioimage" fill className="object-cover" />
                                        </div>
                                        <hr className="opacity-10" />
                                    </>
                                )}
                                <h3 className="card-title m-0 text-[18px] font-[600]">{project.title}</h3>
                                <p className="m-0">{project.description}</p>
                                <hr className="opacity-10" />
                                <div className="flex flex-wrap gap-4 p-2">
                                    {
                                        project.techs.map((tech, index)=>{
                                            return(
                                                <Badge key={index} >
                                                    <Icon query={tech.icon} prefix="simple-icons" width={12} />
                                                    {tech.title}
                                                </Badge>
                                            )
                                        })
                                    }
                                </div>
                                </Link>
                                <div className="flex flex-row gap-4 justify-end p-2" >
                                    {
                                        project.github_url && (
                                            <a href={project.github_url} className="transition-transform duration-300 hover:scale-125 cursor-pointer">
                                                <Icon query="github" width={20} prefix={"simple-icons"} className="text-neutral transition-transform duration-300 group-hover:scale-125"/>
                                            </a>
                                        )
                                    }
                                    {
                                        project.live_url && (
                                            <a href={project.live_url} className="transition-transform duration-300 hover:scale-125 cursor-pointer">
                                                <Icon query="globe" width={20} prefix={"lucide"} className="text-neutral transition-transform duration-300 group-hover:scale-125"/>
                                            </a>
                                        )
                                    }
                                </div>
                            </Card>

                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}