import React, {Fragment, ReactElement} from "react";
import {getProjectBySlag} from "@/data/projects";
import {Button} from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import {getTranslations} from "next-intl/server";
import CurvedSection from "@/components/Sections/CurvedSection";
import {projectType} from "@/types/project";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import Image from "next/image";
import {Card, CardContent} from "@/components/ui/Card";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import StarsBackground from "@/components/ui/StarsBackground";
import LinkButton from "@/components/ui/LinkButton";
import {Badge} from "@/components/ui/Badge";

export default async function ProjectDetails (
    {
        params
    }:{
        params: Promise<{slug:string,}>
    }
):Promise<ReactElement> {
    const {slug} = await params;
    const project = getProjectBySlag("en",slug);
    const translation = await getTranslations("project_details");
    return (
        <main>
            <HeaderSection translation={translation} project={project}/>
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

const HeaderSection = (
    {
        translation,
        project,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        project: projectType | undefined;
    }
)=>{
    return (
        <section className="relative grid grid-cols-1 md:grid-cols-2  md:gap-8 gap-0 text-neutral-content hero-padding items-center section-padding text-center md:text-left">
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
            <div className="flex flex-col gap-4 items-center md:items-start">
                {project?.tag && (
                    <Badge variant="outline">{project?.tag}</Badge>
                )}
                <h1 className="text-4xl font-bold md:text-6xl tracking-tight">
                    {project?.title}
                </h1>
                <div className="md:hidden flex flex-col items-center">
                    <video
                        src={project?.demo_url}
                        autoPlay
                        loop
                        muted
                        playsInline
                        draggable={false}
                        className="w-auto max-w-full rounded-lg pointer-events-none select-none"
                        style={{ height: "50vh" }}
                    />
                </div>
                <p className="md:text-lg text-muted-foreground leading-6 md:leading-8">
                    {project?.description}
                </p>
                <div className="flex flex-row justify-center md:justify-start gap-5">
                    {
                        project?.github_url && (
                            <a href={project?.github_url} target="_blank">
                                <Button className="btn-outline w-35 capitalize">
                                    <Icon query="github" prefix="simple-icons" width={15} />
                                    {translation("github_cta")}
                                </Button>
                            </a>
                        )
                    }
                    {
                        project?.live_url && (
                            <a href={project?.live_url} target="_blank">
                                <Button className="w-35 capitalize">
                                    <Icon query="glob" prefix="lucide" width={12}/>
                                    {translation("live_cta")}
                                </Button>
                            </a>
                        )
                    }
                </div>
            </div>
            <div className="hidden md:flex flex-col items-center">
                <video
                    src={project?.demo_url}
                    autoPlay
                    loop
                    muted
                    playsInline
                    draggable={false}
                    className="w-auto max-w-full pointer-events-none rounded rounded-lg select-none"
                    style={{ height: "60vh" }}
                />
            </div>
        </section>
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
        <CurvedSection  className="section-padding text-center  grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <FadeInUpDiv className={`col-span-1 flex flex-col gap-5`}>
                <h2 className="text-4xl md:text-6xl font-bold capitalize text-center md:text-left">
                <span>
                    {translation("section1.title.part1") + " "}
                </span>
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("section1.title.part2")}
                </span>
                </h2>
                <p className=" text-muted-foreground leading-6 md:leading-8 text-center md:text-left">
                    {project?.project_overview}
                </p>
            </FadeInUpDiv>
            {
                project?.image_url && (
                    <FadeInUpDiv className="col-span-1 w-full aspect-video relative ">
                        <Image src={project.image_url} alt={"project_image"} fill className="object-contain object-center border border-border rounded rounded-lg"  />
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
        <section className="section-padding bg-base-200/40 flex flex-col gap-5">
            <FadeInUpH2 className="text-4xl md:text-6xl font-bold capitalize text-center ">
                <span>
                    {translation("section2.title.part1") + " "}
                </span>
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("section2.title.part2")}
                </span>
            </FadeInUpH2>
            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5  ">
                <Card className="col-span-4 md:col-span-6">
                    <CardContent>
                        <h3 className="card-title m-0! text-[1.5rem] font-[600] capitalize">
                            {translation("section2.subtitle1")}
                        </h3>
                        <div className="flex flex-row gap-2 z-10">
                            <span className="text-muted-foreground">✘</span>
                            <p className="m-0! text-muted-foreground">
                                {project?.the_problem}
                            </p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-4 md:col-span-6 text-base-100 relative overflow-hidden bg-black" >
                    <StarsBackground className="absolute inset-0 w-full h-full opacity-30" />
                    <CardContent className="z-10">
                        <h3 className="card-title m-0! text-[1.5rem] font-[600] z-10 capitalize">
                            {translation("section2.subtitle2")}
                        </h3>
                        <div className="flex flex-row gap-2 z-10">
                            <span className="text-muted-foreground">✔</span>
                            <p className="m-0! text-muted-foreground">
                                {project?.the_solution}
                            </p>
                        </div>
                    </CardContent>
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
            <FadeInUpH2 className="text-4xl md:text-6xl font-bold capitalize text-center ">
                {translation("section3.title")}
            </FadeInUpH2>

            <FadeInUpDiv className="grid grid-cols-1 md:grid-cols-4 gap-5">
                {
                    project?.features?.map((feature, index)=>{
                        return(
                            <Card key={index} className="col-span-1 text-center">
                                <CardContent className="flex flex-col gap-5 items-center ">
                                    <div className="bg-primary/10 rounded-full p-4 text-primary ">
                                        <Icon query={feature.icon} prefix="lucide" width={25} />
                                    </div>
                                    <div className="flex flex-col items-center ">
                                        <h3 className="card-title m-0! text-lg fontbold capitalize">{feature.title}</h3>
                                        <p className=" text-muted-foreground  ">{feature.description}</p>
                                    </div>
                                </CardContent>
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
        <section className="section-grid section-padding bg-base-200/40">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements rounded-[20px] bg-red">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <div className="z-10 py-10 px-10 md:px-20 w-full md:w-fit flex flex-col items-center gap-10">
                    <h2 className="text-[2.5rem] font-[400] text-center text-base-100 z-10 capitalize ">{translation("section4.title")}</h2>
                    <div className=" flex flex-wrap md:flex-row gap-10 md:gap-20 justify-center">
                        {project?.techs.map((techUsed,index)=>{
                            return(
                                <div key={index} className="flex flex-col items-center justify-center group gap-2 " >
                                    <Icon query={techUsed.icon} width={45} prefix={techUsed.prefix} className="text-base-100 transition-transform duration-300 group-hover:scale-125"/>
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
        <section className="section-padding grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-center">
            <FadeInUpH2 className="text-4xl md:text-6xl font-bold capitalize text-center md:text-left col-span-1 md:col-span-2">
                <span >
                    {translation("section5.title.part1") + " "}
                </span>
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("section5.title.part2")}
                </span>
            </FadeInUpH2>
            {project?.architects?.map((architect,index)=>{
                return(
                    <Fragment key={index}>
                        {index % 2 !== 0 && (
                            <FadeInUpDiv className="w-full aspect-video hidden relative md:block">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top border border-border rounded rounded-lg"  />
                            </FadeInUpDiv>
                        )}
                        <FadeInUpDiv className="flex flex-col gap-2 ">
                            <h3 className="text-2xl md:text-4xl capitalize! text-center md:text-left">
                                {architect.title}
                            </h3>
                            <p className="m-0! text-muted-foreground text-center md:text-left">{architect.description}</p>
                        </FadeInUpDiv>
                        {index % 2 !== 1 && (
                            <FadeInUpDiv className="w-full aspect-video relative">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top border border-border rounded rounded-lg"  />
                            </FadeInUpDiv>
                        )}
                        {index % 2 !== 0 && (
                            <FadeInUpDiv className="w-full aspect-video relative block md:hidden">
                                <Image src={architect.url_image} alt={"project_image"} fill className="object-contain object-top border border-border rounded rounded-lg"  />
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
        <section className="section-padding bg-base-200/40 flex flex-col gap-5">
            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5 ">
                <Card className="col-span-4 md:col-span-6">
                    <CardContent>
                        <h3 className=" m-0! text-xl font-[600] capitalize">
                            {translation("section6.title1")}
                        </h3>
                        <div className="flex flex-col ">
                            {project?.result?.map((result,index)=>{
                                return(
                                    <div className="flex flex-row gap-2 z-10" key={index}>
                                        <span className="text-muted-foreground">✔</span>
                                        <p className="m-0! text-muted-foreground">
                                            {result}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-4 md:col-span-6 text-base-100 relative overflow-hidden bg-black" >
                    <StarsBackground className="absolute inset-0 w-full h-full opacity-30" />
                    <CardContent className="z-10">

                        <h3 className=" m-0! text-xl font-[600] w-full capitalize">
                            {translation("section6.title2")}
                        </h3>
                        <div className="flex flex-col ">
                            {project?.future_improvements?.map((improvement,index)=>{
                                return(
                                    <div className="flex flex-row gap-2 z-10" key={index}>
                                        <span className="text-muted-foreground">✔</span>
                                        <p className="m-0! text-muted-foreground">
                                            {improvement}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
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
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white bg-black">
                <StarsBackground className="absolute inset-0 w-full h-full opacity-30" />
                <h2 className="text-4xl font-bold capitalize text-center z-10">
                    {translation("section7.question")}
                </h2>
                <p className="text-muted-foreground z-10">
                    {translation("section7.invitation")}
                </p>
                <div className="flex justify-center z-10">
                    <LinkButton href="/contact">{translation("section7.call-to-action")}</LinkButton>
                </div>
            </FadeInUpDiv>
        </section>
    )
}