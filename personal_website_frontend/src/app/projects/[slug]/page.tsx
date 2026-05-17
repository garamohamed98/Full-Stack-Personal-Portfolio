import React, {Fragment, ReactElement} from "react";
import {getProjectBySlag} from "@/data/projects";
import HeroSection from "@/components/Sections/HeroSection";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import {getTranslations} from "next-intl/server";
import CurvedSection from "@/components/Sections/CurvedSection";
import {projectType} from "@/types/project";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import Image from "next/image";
import Card from "@/components/ui/Card";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import StarsBackground from "@/components/ui/StarsBackground";
import {FaCheck} from "react-icons/fa6";
import {RxCross2} from "react-icons/rx";
import LinkButton from "@/components/ui/LinkButton";

export default async function ProjectDetails (
    {
        params
    }:{
        params: Promise<{slug:string,locale:string}>
    }
):Promise<ReactElement> {
    const {slug, locale} = await params;
    const project = getProjectBySlag(locale,slug);
    const translation = await getTranslations("project_details");
    return (
        <main>
            <HeroSection
                header={project?.title}
                description={project?.description}
            >
                <div className="flex flex-row gap-10 justify-center mt-10 animate-fadeDown">
                    {
                        project?.github_url && (
                            <a href={project?.github_url}>
                                <Button className="btn-outline w-35 capitalize">
                                    <Icon query="github" prefix="simple-icons" width={15} />
                                    {translation("github_cta")}
                                </Button>
                            </a>
                        )
                    }
                    {
                        project?.live_url && (
                            <a href={project?.live_url}>
                                <Button className="w-35 capitalize">
                                    <Icon query="glob" prefix="lucide" width={12}/>
                                    {translation("live_cta")}
                                </Button>
                            </a>
                        )
                    }
                </div>
            </HeroSection>
            {
                project?.project_overview && (
                    <ProjectOverviewSection translation={translation} project={project} />
                )
            }
            {
                project?.the_problem && project?.the_solution && (
                    <ProblemAndSolutionSection translation={translation} project={project} />
                )
            }
            {
                project?.features && (
                    <FeaturesSection translation={translation} project={project} />
                )
            }
            <TechStackSection translation={translation} project={project} />
            {
                project?.architects && (
                    <ArchitectureSection translation={translation} project={project} />
                )
            }
            {
                project?.result && project?.future_improvements && (
                    <ResultAndFutureSection translation={translation} project={project} />
                )
            }
            <CallToActionSection translation={translation} />
        </main>
    )
}

const ProjectOverviewSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
):ReactElement =>{
    return (
        <CurvedSection className="section-padding grid grid-cols-4 md:grid-cols-12 gap-5">
            <FadeInUpDiv className={`col-span-4 ${project?.image_url?"md:col-span-6":"md:col-span-12"} flex flex-col gap-5`}>
                <h2 className="text-[2.5rem] capitalize text-center md:text-left">
                <span>
                    {translation("section1.title.part1") + " "}
                </span>
                    <span className="text-primary">
                    {translation("section1.title.part2")}
                </span>
                </h2>
                <p className="text-center md:text-left">
                    {project?.project_overview}
                </p>
            </FadeInUpDiv>
            {
                project?.image_url && (
                    <FadeInUpDiv className="col-span-4 md:col-span-6 h-40 md:h-80 relative">
                        <Image src={project.image_url} alt={"project_image"} fill className="object-contain object-top "  />
                    </FadeInUpDiv>
                )
            }
        </CurvedSection>
    )
}


const ProblemAndSolutionSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return(
        <section className="section-padding bg-base-200 flex flex-col gap-5">
            <FadeInUpH2 className="text-[2.5rem] capitalize text-center ">
                <span>
                    {translation("section2.title.part1") + " "}
                </span>
                <span className="text-primary">
                    {translation("section2.title.part2")}
                </span>
            </FadeInUpH2>
            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5  ">
                <Card className="col-span-4 md:col-span-6">
                    <h3 className="card-title m-0! text-[1.5rem] font-[600]">
                        {translation("section2.subtitle1")}
                    </h3>
                    <div className="flex flex-row gap-2 z-10">
                        <RxCross2 className="opacity-81 mt-[10px]" />
                        <p className="m-0!">
                            {project?.the_problem}
                        </p>
                    </div>
                </Card>
                <Card className="col-span-4 md:col-span-6 text-base-100" bodyClassName="relative overflow-hidden rounded-box">
                    <StarsBackground className="absolute inset-0 w-full h-full" />
                    <h3 className="card-title m-0! text-[1.5rem] font-[600] z-10">
                        {translation("section2.subtitle2")}
                    </h3>
                    <div className="flex flex-row gap-2 z-10">
                        <FaCheck className="mt-[10px]" />
                        <p className="m-0!">
                            {project?.the_solution}
                        </p>
                    </div>
                </Card>
            </FadeInUpDiv>
        </section>
    )
}

const FeaturesSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return (
        <section className="section-padding flex flex-col gap-5">
            <FadeInUpH2 className="text-[2.5rem] capitalize text-center ">
                {translation("section3.title")}
            </FadeInUpH2>

            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5">
                {
                    project?.features?.map((feature, index)=>{
                        return(
                            <Card className="col-span-4 md:col-span-4" key={index} bodyClassName="flex flex-col items-center">
                                <div className="bg-primary/10 rounded-full p-4">
                                    <Icon query={feature.icon} prefix="lucide" width={35} className={`text-primary`}/>
                                </div>
                                <h3 className="card-title m-0! text-[1.5rem] font-[600]">
                                    {feature.title}
                                </h3>
                                <p className="m-0!">
                                    {feature.description}
                                </p>
                            </Card>
                        )
                    })
                }
            </FadeInUpDiv>
        </section>
    )
}

const TechStackSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return(
        <section className="section-grid section-padding bg-base-200">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements rounded-[20px] bg-red">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <div className="z-10 py-10 px-10 md:px-20 w-full md:w-fit flex flex-col items-center gap-10">
                    <h2 className="text-[2.5rem] font-[400] text-center text-base-100 z-10 capitalize ">{translation("section4.title")}</h2>
                    <div className=" flex flex-wrap md:flex-row gap-10 md:gap-20 justify-center">
                        {project?.techs.map((techUsed,index)=>{
                            return(
                                <div key={index} className="flex flex-col items-center justify-center group gap-2 " >
                                    <Icon query={techUsed.icon} width={45} prefix={"simple-icons"} className="text-base-100 transition-transform duration-300 group-hover:scale-125"/>
                                    <span className="text-text-inverse opacity-100 md:opacity-0 transition-opacity duration-300 group-hover:opacity-100">{techUsed.title}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </FadeInUpDiv>
        </section>
    )
}

const ArchitectureSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return(
        <section className="section-padding grid grid-cols-4 md:grid-cols-12 gap-5 md:gap-9">
            <FadeInUpH2 className="text-[2.5rem] capitalize text-center md:text-left col-span-4 md:col-span-12">
                <span >
                    {translation("section5.title.part1") + " "}
                </span>
                <span className="text-primary">
                    {translation("section5.title.part2")}
                </span>
            </FadeInUpH2>
            {project?.architects?.map((architect,index)=>{
                return(
                    <Fragment key={index}>
                        {index % 2 !== 0 && (
                            <FadeInUpDiv className="col-span-4 md:col-span-6 h-80 relative hidden md:block">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top "  />
                            </FadeInUpDiv>
                        )}
                        <FadeInUpDiv className="flex flex-col gap-3 col-span-4 md:col-span-6">
                            <h3 className="col-span-4 md:col-span-12 text-[2rem] capitalize! text-center md:text-left">
                                {architect.title}
                            </h3>
                            <p className="m-0! text-center md:text-left">{architect.description}</p>
                        </FadeInUpDiv>
                        {index % 2 !== 1 && (
                            <FadeInUpDiv className="col-span-4 md:col-span-6 h-60 md:h-80 relative">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top "  />
                            </FadeInUpDiv>
                        )}
                        {index % 2 !== 0 && (
                            <FadeInUpDiv className="col-span-4 md:col-span-6 h-60 md:h-80 relative block md:hidden">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top "  />
                            </FadeInUpDiv>
                        )}
                    </Fragment>
                )
            })}
        </section>
    )
}


const ResultAndFutureSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return(
        <section className="section-padding bg-base-200 flex flex-col gap-5">
            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5 ">
                <Card className="col-span-4 md:col-span-6">
                    <h3 className="card-title m-0! text-[1.5rem] font-[600]">
                        {translation("section6.title1")}
                    </h3>
                    <div className="flex flex-col ">
                        {project?.result?.map((result,index)=>{
                            return(
                                <div className="flex flex-row gap-2 z-10" key={index}>
                                    <FaCheck className="mt-[10px]" />
                                    <p className="m-0!">
                                        {result}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </Card>
                <Card className="col-span-4 md:col-span-6 text-base-100" bodyClassName="relative overflow-hidden rounded-box">
                    <StarsBackground className="absolute inset-0 w-full h-full" />
                    <h3 className="card-title m-0! text-[1.5rem] font-[600] z-10">
                        {translation("section6.title2")}
                    </h3>
                    <div className="flex flex-col ">
                        {project?.future_improvements?.map((improvement,index)=>{
                            return(
                                <div className="flex flex-row gap-2 z-10" key={index}>
                                    <FaCheck className="mt-[10px]" />
                                    <p className="m-0!">
                                        {improvement}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </Card>
            </FadeInUpDiv>
        </section>
    )
}


const CallToActionSection = (
    {
        translation,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
    }
)=>{
    return(
        <section className="section-grid section-padding">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <h2 className="text-[2.5rem] font-[400] text-center text-base-100 z-10 capitalize ">
                    {translation("section7.question")}
                </h2>
                <p className="font-[100] opacity-100 z-10">
                    {translation("section7.invitation")}
                </p>
                <div className="flex justify-center z-10">
                    <LinkButton href="/contact">{translation("section7.call-to-action")}</LinkButton>
                </div>
            </FadeInUpDiv>
        </section>
    )
}