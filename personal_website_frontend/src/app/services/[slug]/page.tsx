import React, {ReactElement} from "react";
import {getServiceBySlag} from "@/data/services";
import HeroSection from "@/components/Sections/HeroSection";
import CurvedSection from "@/components/Sections/CurvedSection";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {Card, CardContent} from "@/components/ui/Card";
import {Button} from "@/components/ui/Button";
import {FaCheck} from "react-icons/fa6";
import StarsBackground from "@/components/ui/StarsBackground";
import { RxCross2 } from "react-icons/rx";
import {getTranslations} from "next-intl/server";
import {serviceType} from "@/types/service";
import Icon from "@/components/ui/Icon";
import VerticalTimeline from "@/components/ui/VerticalTimeline";
import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";


export default async function ServiceDetails (
    {
        params
    }:{
        params: Promise<{slug:string}>
    }
):Promise<ReactElement>{
    const {slug, } = await params;
    const service = getServiceBySlag("en",slug)
    const translation = await getTranslations("service-details")
    return (
        <main>
            <HeroSection
                header={service?.title}
                description={service?.description}
             >
                <div className="flex flex-row gap-10 justify-center mt-10 animate-fadeDown">
                    <Link href={`/services`}>
                        <Button className="btn-outline w-35">
                            {translation("header.call-to-action-1")}
                        </Button>
                    </Link>
                    <Link href={`/services/${slug}/request`}>
                        <Button className="w-35">
                            {translation("header.call-to-action-2")}
                        </Button>
                    </Link>
                </div>
            </HeroSection>
            <ServiceExplainSection translation={translation} service={service} />
            <ProblemSolutionSection translation={translation} service={service} />
            <UseCaseSection translation={translation} service={service} />
            <TechnologyUsedSection translation={translation} service={service} />
            <DevelopmentProcessSection translation={translation} service={service} />
        </main>
    )
}

const ServiceExplainSection = (
    {
        translation,
        service,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        service: serviceType | undefined;
    }
):ReactElement=>{
    return(
        <CurvedSection className="section-padding flex flex-col gap-4">
            <FadeInUpH2 className="text-[2.5rem] capitalize text-center md:text-left">
                <span>
                    {translation("section1.title.part1") + " "}
                </span>
                <span className="text-primary">
                    {translation("section1.title.part2")}
                </span>
            </FadeInUpH2>
            <FadeInUpDiv>
                <p className="text-center md:text-justify">
                    {service?.clearDescription}
                </p>
            </FadeInUpDiv>
        </CurvedSection>
    )
}

const ProblemSolutionSection = (
    {
        translation,
        service,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        service: serviceType | undefined;
    }
):ReactElement =>{
    return(
        <section className="section-padding bg-base-200 flex flex-col gap-2">
            <FadeInUpH2 className="text-[2.5rem] text-center">
                <span>
                    {translation("section2.title.part1") + " "}
                </span>
                <span className="text-primary">
                    {translation("section2.title.part2")}
                </span>
            </FadeInUpH2>
            <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-8">
                <p className="text-center col-span-4 md:col-span-12">
                    {translation("section2.description")}
                </p>
                <Card className="col-span-4 md:col-span-6">
                    <h3 className="card-title m-0! text-[1.5rem] font-[600]">{translation("section2.card1-title")}</h3>
                    {service?.problems.map((problem,index)=>{
                        return(
                            <div className="flex flex-row gap-2 " key={index} >
                                <RxCross2 className="opacity-81 mt-[10px]" />
                                <p className="m-0!" >
                                    {problem}
                                </p>
                            </div>
                        )
                    })}
                </Card>
                <Card className="col-span-4 md:col-span-6 text-base-100" >
                    <CardContent className="relative overflow-hidden rounded-box">
                        <StarsBackground className="absolute inset-0 w-full h-full" />
                        <h3 className="card-title m-0! text-[1.5rem] font-[600] z-10">{translation("section2.card2-title")}</h3>
                        {service?.solutions.map((solution,index)=>{
                            return(
                                <div className="flex flex-row gap-2 z-10 " key={index} >
                                    <FaCheck className="mt-[10px]" />
                                    <p className="m-0! opacity-100" >
                                        {solution}
                                    </p>
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
            </FadeInUpDiv>
        </section>
    )
}

const UseCaseSection = (
    {
        translation,
        service,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        service: serviceType | undefined;
    }
)=>{
    return(
        <section className="section-grid section-padding">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[2.5rem] text-center capitalize">
                <span>
                    {translation("section3.title.part1") + " "}
                </span>
                <span className="text-primary">
                    {translation("section3.title.part2")}
                </span>
            </FadeInUpH2>
            <p className="col-span-4 md:col-span-12 text-center">{translation("section3.description")}</p>
            {service?.useCases.map((service, index)=>{
                return(
                    <Card key={index} className="col-span-4 w-full" >
                        <CardContent className="flex flex-col items-center">
                            <div className="bg-primary/10 rounded-full p-4">
                                <Icon query={service.icon} width={35} prefix={"lucide"} className="text-primary"/>
                            </div>
                            <h3 className="card-title m-0! text-[1.5rem] font-[600] text-center w-fit">{service.title}</h3>
                            <p className="!m-0 text-center">{service.description}</p>
                        </CardContent>
                    </Card>
                )
            })}
        </section>
    )
}

const TechnologyUsedSection = (
    {
        translation,
        service,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        service: serviceType | undefined;
    }
)=>{
    return(
        <section className="section-grid section-padding bg-base-200">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements rounded-[20px] bg-red">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <div className="z-10 py-10 px-10 md:px-20 w-full md:w-fit flex flex-col items-center gap-10">
                    <h2 className="text-[2.5rem] font-[400] text-center text-base-100 z-10 capitalize ">{translation("section4.title")}</h2>
                    <div className=" flex flex-wrap md:flex-row gap-10 md:gap-20 justify-center">
                        {service?.techsUsed.map((techUsed,index)=>{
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

const DevelopmentProcessSection = (
    {
        translation,
        service,
    }:{
        translation: Awaited<ReturnType<typeof getTranslations>>;
        service: serviceType | undefined;
    }
)=>{
    return(
        <section className="section-padding flex flex-col items-center gap-15">
            <FadeInUpH2 className="text-[2.5rem] text-center capitalize">
                <span>{translation("section5.title.part1") + " "}</span>
                <span className="text-primary">{translation("section5.title.part2")}</span>
            </FadeInUpH2>

            <VerticalTimeline>
                {
                    service?.developmentProcesses.map((process,index)=>{
                        return(
                            <li key={index}>
                                <div className="timeline-middle">
                                    <FaCheckCircle size={18} className="text-primary" />
                                </div>
                                {index !== 0 && (
                                    <hr/>
                                )}
                                <FadeInUpDiv className={index % 2 == 0?"timeline-start mb-10 md:text-end":"timeline-end md:mb-10"}>
                                    <h3 className="text-primary">{process.title}</h3>
                                    <p>{process.description}</p>
                                </FadeInUpDiv>
                                {index !== service?.developmentProcesses.length - 1 && (
                                    <hr />
                                )}
                            </li>
                        )
                    })
                }
            </VerticalTimeline>

        </section>
    )
}

