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



const Services = () => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeroSection
        page={translation("page")}
        header={translation("header")}
        description={translation("description")}
      />
      <ServicesSection translation={translation}/>
    </main>
  );
};

export default Services;


const ServicesSection = (
    {
        translation,
    }:
    {
        translation: ReturnType<typeof useTranslations>;
    }
) : ReactElement =>{

    const services = [
        {
            title: "Full-Stack Web Applications",
            description: "Build complete web applications from backend architecture to modern frontend interfaces.",
            clearDescription: "I design and develop complete web applications from backend architecture" +
    "to modern user interfaces. This includes database design, secure APIs," +
    "and scalable frontend applications.",
            techs: [
                "Next.js","Spring Boot","Tailwind CSS"
            ],
            theHelp:[
                "SaaS platforms",
                "Internal business tools",
                "Community or social platforms",
                "Dashboards and admin panels",
                "Custom web applications",
            ],
            serviceIncludes:[
                "Backend API development",
                "Database architecture",
                "Authentication systems",
                "Frontend application",
                "Deployment setup"
            ],

        },
        {
            title: "Full-Stack Web Applications",
            description: "Build complete web applications from backend architecture to modern frontend interfaces.",
            clearDescription: "I design and develop complete web applications from backend architecture" +
                "to modern user interfaces. This includes database design, secure APIs," +
                "and scalable frontend applications.",
            techs: [
                "Next.js","Spring Boot","Tailwind CSS"
            ],
            theHelp:[
                "SaaS platforms",
                "Internal business tools",
                "Community or social platforms",
                "Dashboards and admin panels",
                "Custom web applications",
            ],
            serviceIncludes:[
                "Backend API development",
                "Database architecture",
                "Authentication systems",
                "Frontend application",
                "Deployment setup"
            ],

        },
        {
            title: "Full-Stack Web Applications",
            description: "Build complete web applications from backend architecture to modern frontend interfaces.",
            clearDescription: "I design and develop complete web applications from backend architecture" +
                "to modern user interfaces. This includes database design, secure APIs," +
                "and scalable frontend applications.",
            techs: [
                "Next.js","Spring Boot","Tailwind CSS"
            ],
            theHelp:[
                "SaaS platforms",
                "Internal business tools",
                "Community or social platforms",
                "Dashboards and admin panels",
                "Custom web applications",
            ],
            serviceIncludes:[
                "Backend API development",
                "Database architecture",
                "Authentication systems",
                "Frontend application",
                "Deployment setup"
            ],

        },
        {
            title: "Full-Stack Web Applications",
            description: "Build complete web applications from backend architecture to modern frontend interfaces.",
            clearDescription: "I design and develop complete web applications from backend architecture" +
                "to modern user interfaces. This includes database design, secure APIs," +
                "and scalable frontend applications.",
            techs: [
                "Next.js","Spring Boot","Tailwind CSS"
            ],
            theHelp:[
                "SaaS platforms",
                "Internal business tools",
                "Community or social platforms",
                "Dashboards and admin panels",
                "Custom web applications",
            ],
            serviceIncludes:[
                "Backend API development",
                "Database architecture",
                "Authentication systems",
                "Frontend application",
                "Deployment setup"
            ],

        },
    ]

    return (
        <CurvedSection className="section-grid section-padding items-center">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">
                <span className="text-primary">{translation("section1.header").split(' ')[0] + " "}</span>
                <span>{translation("section1.header").split(' ')[1]}</span>
            </FadeInUpH2>
            <FadeInUpDiv className="col-span-4 md:col-span-12 section-grid ">
                {
                    services.map((service, index) => (
                        <Fragment key={index}>
                            <Card
                                className="col-span-4 cursor-pointer transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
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
                            <Modal modalId={`service_${index}`} bottomContent={
                                <div className="w-full flex flex-row justify-center pt-4">
                                    <Button>{translation("section1.modal.call-to-action")}</Button>
                                </div>
                            } >
                                <h3 className="card-title m-0! text-[25px] font-[100]">{service.title}</h3>
                                <p >{service.clearDescription}</p>
                                <h4 className="font-[500] mt-4 mb-2">{translation("section1.modal.title1")}</h4>
                                {service.theHelp.map((help, index) => (
                                    <div className="flex flex-row gap-2 " key={index}>
                                        <FaCheck className="opacity-30 mt-[10px]" />
                                        <p className="m-0!" >
                                            {help}
                                        </p>
                                    </div>

                                ))}
                                <h4 className="font-[500] mt-4 mb-2">{translation("section1.modal.title2")}</h4>
                                {service.serviceIncludes.map((include, index) => (
                                    <div className="flex flex-row gap-2 " key={index}>
                                        <FaCheck className="opacity-30 mt-[10px]" />
                                        <p className="m-0!" >
                                            {include}
                                        </p>
                                    </div>
                                ))}
                                <h4 className="font-[500] mt-4 mb-2">{translation("section1.modal.title3")}</h4>
                                {service.techs.map((tech, index) => (
                                    <div className="flex flex-row gap-2 " key={index}>
                                        <FaCheck className="opacity-30 mt-[10px]" />
                                        <p className="m-0!" >
                                            {tech}
                                        </p>
                                    </div>
                                ))}
                            </Modal>
                        </Fragment>
                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}
