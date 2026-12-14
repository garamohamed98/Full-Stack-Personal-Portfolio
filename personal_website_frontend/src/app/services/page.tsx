import CurvedSection from "@/components/Sections/CurvedSection";
import { useTranslations } from "next-intl";
import React, { ReactElement} from "react";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import {Badge} from "@/components/ui/Badge";
import Link from "next/link";
import {getServices} from "@/data/services";
import {Card, CardContent} from "@/components/ui/Card";
import StarsBackground from "@/components/ui/StarsBackground";
import {Button, buttonVariants} from "@/components/ui/Button";
import VerticalProjectsCarousel from "@/features/content/components/VerticalProjectsCarousel";
import {Service} from "@/types/service";
import Icon from "@/components/ui/Icon";
import {cn} from "cn";
import {Gift} from "lucide-react";



const Services = (

) => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeaderSection translation={translation} />
      <ServicesSection translation={translation} locale={"en"}/>
        <AboutProjectCTASection translation={translation} />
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
                    <VerticalProjectsCarousel />
                </div>
                <p className="md:text-lg text-muted-foreground leading-6 md:leading-8">
                    {translation("description")}
                </p>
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
                <VerticalProjectsCarousel />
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

    const services1 = getServices(locale);

    const services: Service[] = [
        {
            slug: "website",
            icon: "globe",
            title: "A website that represents your business",
            pricing:"500–1,500",
            unit:"DT",
            goal: "Look professional and turn visitors into clients.",
            features: [
                "Responsive on mobile and desktop",
                "Your message delivered with clear design and subtle animations",
                "Easy to update yourself, no developer needed",
                "Calls to action that turn visitors into clients",
                "Fast loading and search-friendly",
            ],
            gains: [
                "Turn more of your existing visitors into paying clients",
                "Look credible next to bigger competitors, so you can charge fair prices",
                "Save the cost of hiring someone for every small edit",
            ],
        },
        {
            slug: "booking-and-payments",
            icon: "calendar-check",
            title: "Online booking and payments",
            pricing:"1,000–3,500",
            unit:"DT",
            goal: "Let customers book and pay by themselves, at any hour.",
            features: [
                "Live calendar and availability",
                "Online payments or deposits at booking",
                "Automatic confirmations, reminders and receipts",
                "Admin dashboard to manage everything",
            ],
            gains: [
                "Capture bookings at night and on weekends, when you’re closed",
                "Get paid upfront, with fewer no-shows and empty slots",
                "Get hours back every week instead of answering messages and chasing invoices",
            ],
        },
        {
            slug: "ai-integration",
            icon: "bot",
            title: "AI integration",
            pricing:"Custom quote",
            goal: "Use AI to answer, recommend and save time.",
            features: [
                "Chatbot that answers customer questions 24/7",
                "Product and content recommendations",
                "Automatic replies, summaries and reports",
                "Connected to your own data and tools",
            ],
            gains: [
                "Serve more customers without hiring more staff",
                "Suggest the right product at the right time, which can raise the value of each sale",
                "Save hours of repeated support work",
            ],
        },
        {
            slug: "workflow-automation",
            icon: "workflow",
            title: "Workflow automation",
            pricing:"Custom quote",
            goal: "Let your tools do the repetitive work.",
            features: [
                "Connect your apps so data moves by itself",
                "Automatic emails, reminders and follow-ups",
                "Reports generated without spreadsheets",
                "Alerts when something needs attention",
            ],
            gains: [
                "Cut hours of manual copy-paste every week",
                "Avoid costly human mistakes",
                "Follow up with every lead on time, so fewer are lost",
            ],
        },
        {
            slug: "custom-software",
            icon: "layers",
            title: "Custom software",
            pricing:"2,500–30,000+",
            unit:"DT",
            goal: "A tool built around the way your business works.",
            features: [
                "Secure logins, roles and permissions for your team or clients",
                "Dashboards and reports in real time",
                "Scalable architecture ready for growth",
                "A first version fast, then improved with your feedback",
            ],
            gains: [
                "See your real numbers and decide faster",
                "Stop paying for software features you don’t use",
                "Test your idea with real users before spending big, and grow without a rewrite",
            ],
            examples: ["ERP and management systems", "SaaS products", "Client portals", "Online stores"],
        },
        {
            slug: "maintenance-support",
            icon: "shield-check",
            title: "Maintenance & Support",
            pricing: "80–300",
            unit: "DT / month",
            goal: "Keep your website or application secure, updated and running smoothly with ongoing technical support.",
            features: [
                "Essential: Regular backups, security checks and uptime monitoring.",
                "Professional: Everything in Essential, plus software updates, technical assistance and 1 hour of minor improvements per month.",
                "Advanced: Everything in Professional, plus application and database monitoring, priority support and 3 hours of minor improvements per month."
            ],
            gains: [
                "Keep your website secure and reduce the risk of unexpected downtime.",
                "Catch technical issues early before they affect your customers.",
                "Get ongoing technical support without hiring a full-time developer."
            ],
            note: "Every project includes a one-year warranty and free maintenance during the first year, within the agreed support scope."
        }
    ];

    return (
        <CurvedSection className="flex flex-col gap-8 section-padding items-center">
            <FadeInUpH2 className=" text-[3rem] font-[700] text-center md:text-left capitalize">
                <span >Digital Solutions </span>
                <span className="text-primary">for Your Business</span>
            </FadeInUpH2>
            <FadeInUpDiv className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {
                    services.map((service, index) => (
                        <Card
                            key={index}
                        >
                            <CardContent className="flex flex-col gap-4  ">
                                <div className="flex flex-row ">
                                    <div className="bg-primary/10 rounded-full p-4 text-primary ">
                                        <Icon query={service.icon} prefix="lucide" width={25} />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="card-title m-0! text-lg fontbold capitalize">{service.title}</h3>
                                    <p className="text-primary">
                                        <span  className="text-3xl    font-black uppercase w-full ">{service.pricing}</span>
                                        {
                                            service.unit && (
                                                <span>{" " + service.unit}</span>
                                            )
                                        }
                                    </p>
                                    <p className=" text-muted-foreground  ">{service.goal}</p>
                                    <div className="flex flex-col gap-2 z-10">
                                        {
                                            service.features.map((feature, index) => (
                                                <p key={index} >
                                                    <span >▸ </span>
                                                    <span >
                                                        {feature}
                                                    </span>
                                                </p>
                                            ))
                                        }
                                    </div>
                                    <div className="flex flex-col gap-2 p-4 bg-primary/10 rounded rounded-lg ">
                                        <span className="text-primary font-black">What you gain</span>
                                        {
                                            service.gains.map((gain, index) => (
                                                <p key={index} className="font-medium">
                                                    <span>✔ </span>
                                                    <span>{gain}</span>
                                                </p>
                                            ))
                                        }
                                    </div>
                                </div>
                                {
                                    service.examples && (
                                        <div className="flex flex-wrap gap-2 items-center">
                                            <span className="font-bold">Example: </span>
                                            {service.examples.map((example, index) => (
                                                <Badge variant="secondary" key={index}>{example}</Badge>
                                            ))}
                                        </div>
                                    )
                                }
                                {
                                    service.note && (
                                        <div className="bg-primary rounded rounded-lg text-base-100 p-4 flex flex-row gap-4 items-center">
                                            <Gift size={60}/> <p>{service.note}</p>
                                        </div>
                                    )
                                }
                            </CardContent>
                        </Card>
                    ))
                }
            </FadeInUpDiv>
        </CurvedSection>
    )
}

const AboutProjectCTASection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
): ReactElement=>{
    return (
        <section className="section-grid bg-base-200 section-padding">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <h2 className="text-4xl font-bold capitalize text-center z-10">Have something else in mind?</h2>
                <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8 z-10">
                    Book a free consultation to discuss your goals, review your requirements, and figure out the right approach. Don't see what you're looking for in the services above? We can discuss that too.
                </p>
                <div className="flex justify-center z-10">
                    <Link href="/book" className={cn(buttonVariants())}>
                        Book a Free Consultation
                    </Link>
                </div>
            </FadeInUpDiv>
        </section>
    )
}
