import CurvedSection from "@/components/Sections/CurvedSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import React, {Fragment, ReactElement} from "react";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import CardAction from "@/components/ui/CardAction";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { FaCheck } from "react-icons/fa6";
import Link from "next/link";
import {getServices} from "@/data/services";



const Services = (
    {
        params
    }:{
        params:{locale:string}
    }
) => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeroSection
        page={translation("page")}
        header={translation("header")}
        description={translation("description")}
      />
      <ServicesSection translation={translation} locale={params.locale}/>
    </main>
  );
};

export default Services;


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
                                modalId={`service_${index}`}
                            >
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
                            </Card>
                        </Link>
                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}
