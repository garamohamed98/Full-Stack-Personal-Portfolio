import CurvedSection from "@/components/Sections/CurvedSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import React, {Fragment, ReactElement} from "react";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import {Badge} from "@/components/ui/Badge";
import CardAction from "@/components/ui/CardAction";
import Link from "next/link";
import {getServices} from "@/data/services";
import {Card, CardContent} from "@/components/ui/Card";
import StarsBackground from "@/components/ui/StarsBackground";
import FeatureCarousel from "@/components/ui/FeatureCarousel";
import {Button} from "@/components/ui/Button";



const Services = (

) => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeaderSection translation={translation} />
      <ServicesSection translation={translation} locale={"en"}/>
    </main>
  );
};

export default Services;


const HeaderSection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
)=>{
    return(
        <section className="relative grid grid-cols-1 md:grid-cols-2  md:gap-8 gap-0 text-neutral-content hero-padding items-center section-padding text-center md:text-left" >
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
            <div className="flex flex-col gap-4">

                <h1 className="text-4xl font-bold md:text-6xl tracking-tight">
                  <span>
                    {translation("header.part1") + " "}
                  </span>
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("header.part2")}
                  </span>
                </h1>
                <div className="md:hidden flex flex-col ">
                    <FeatureCarousel />
                </div>
                <p className="md:text-lg text-muted-foreground leading-6 md:leading-8">
                    {translation("description")}
                </p>
                <span className="text-lg  font-light ">{translation("tag")}</span>
                <div className="flex flex-row justify-center md:justify-start gap-5">
                    <Link href={"/services"}>
                        <Button variant="outline" className="btn-outline w-35">
                            {translation("call-to-action1")}
                        </Button>
                    </Link>
                    <Link href={"/contact"}>
                        <Button className="w-35">
                            {translation("call-to-action2")}
                        </Button>
                    </Link>
                </div>
            </div>
            <div className="md:flex flex-col hidden">
                <FeatureCarousel />
            </div>
        </section>
    )
};


const ServicesSection = (
    {
        translation,
        locale,
    }:
    {
        translation: ReturnType<typeof useTranslations>;
        locale:string;
    }
) : ReactElement =>{

    const services = getServices(locale);

    return (
        <CurvedSection className="section-grid section-padding items-center">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">
                <span className="text-primary">{translation("section1.header").split(' ')[0] + " "}</span>
                <span>{translation("section1.header").split(' ')[1]}</span>
            </FadeInUpH2>
            <FadeInUpDiv className="col-span-4 md:col-span-12 section-grid ">
                {
                    services.map((service, index) => (
                        <Link href={`/services/${service.slug}`} key={index} className="col-span-4">
                            <Card
                                className="cursor-pointer transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
                            >
                                <CardContent>
                                    <h3 className="card-title m-0! text-[18px] font-[600]">{service.title}</h3>
                                    <p className="m-0 ">{service.description}</p>
                                    <hr className="opacity-10" />
                                    <div className="flex flex-wrap gap-2">
                                        {
                                            service.techs.map((tag, index) => (
                                                <Badge key={index}>{tag}</Badge>
                                            ))
                                        }
                                    </div>
                                    <CardAction />
                                </CardContent>
                            </Card>
                        </Link>
                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}
