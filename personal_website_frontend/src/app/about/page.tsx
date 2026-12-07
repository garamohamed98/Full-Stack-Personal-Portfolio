import CurvedSection from "@/components/Sections/CurvedSection";
import LinkButton from "@/components/ui/LinkButton";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, {Fragment, ReactElement} from "react";
import { BiLogoSpringBoot } from "react-icons/bi";
import { RiNextjsFill } from "react-icons/ri";
import { DiDjango } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiPostgresql } from "react-icons/di";
import StarsBackground from "@/components/ui/StarsBackground";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import CardAction from "@/components/ui/CardAction";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import { TbPointFilled } from "react-icons/tb";
import { RiGraduationCapFill } from "react-icons/ri";
import {Button} from "@/components/ui/Button";




const About = () => {
  const translation = useTranslations("about");

  return (
    <main>
        <IntroductionSection
            translation={translation}
        />
        <AboutMeSection
            translation={translation}
        />
        <SkillsSection />
        <ExperiencesSection
            translation={translation}
        />
        <EducationSection
            translation={translation}
        />
        <CallToActionSection
            translation={translation}
        />
    </main>
  );
};

export default About;

const IntroductionSection = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
): ReactElement =>{
    return(
        <HeroSection page={translation("page")} className="flex flex-col text-center items-center animate-fadeIn gap-10 pt-40! pb-50! md:pb-35! md:pt-60! ">
            <h1 className="animate-fadeUp flex flex-col md:flex-row gap-10 md:gap-4 md:font-bold! leading-none text-[4rem] md:text-[5rem]!">
                <span>{translation("salutation")}</span>
                <span className="text-primary">{translation("introducing-name")}</span>
            </h1>
            <p className="text-text-inverse font-[400]! opacity-100! text-[1.5rem]! mb-0! animate-fadeUp">{translation("introducing-job-description")}</p>
            <div className="w-full h-[1.5px] bg-base-200 animate-grow opacity-10!" />
            <p className="opacity-100 text-center  font-[400]! animate-fadeDown">
                {translation("description")}
            </p>
        </HeroSection>
    )
}



const AboutMeSection = (
    {
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
    }
): ReactElement => {
    return (
        <CurvedSection className="section-grid section-padding items-center ">
            <FadeInUpDiv className="flex flex-col text-center md:text-left col-span-4 md:col-span-6 gap-5 ">
                <h2 className="text-center md:text-left">
                    <span className="text-black">{translation("section1.header").split(' ')[0] + " "}</span>
                    <span className="text-primary">{translation("section1.header").split(' ')[1]}</span>
                </h2>
                <div className="block md:hidden ">
                    <Image
                        width={750}
                        height={500}
                        src="/images/space-programming.svg"
                        alt="space programming image"
                    />
                </div>
                <div>
                    <p>{translation("section1.description.p1")}</p>
                    <p>{translation("section1.description.p2")}</p>
                </div>
                <div className="flex flex-row gap-8 animate-fadeIn justify-center md:justify-start">
                    <Button className="btn-outline w-32">{translation("section1.call-to-action-1")}</Button>
                    <Button className="w-32">{translation("section1.call-to-action-2")}</Button>
                </div>
            </FadeInUpDiv>
            <FadeInUpDiv className="md:col-span-6 hidden md:block">
                <Image
                    width={750}
                    height={500}
                    src="/images/space-programming.svg"
                    alt="space programming image"

                />
            </FadeInUpDiv>
        </CurvedSection>
    );
};

const SkillsSection = ()=>{

    const techs = [
        {"name": "Spring Boot","icon":BiLogoSpringBoot,},
        {"name": "Next.js","icon":RiNextjsFill},
        {"name": "Django","icon":DiDjango},
        {"name": "Tailwind CSS","icon":RiTailwindCssFill},
        {"name": "Postgresql","icon":DiPostgresql}
    ]

    return(
        <div className="section-grid section-padding bg-base-200 ">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements rounded-[20px] ">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <div className="py-4 z-10 px-10 md:px-20 w-full md:w-fit rounded-[20px] flex flex-wrap md:flex-row gap-10 md:gap-20" >
                    {techs.map((Tech, index) => {
                        return (
                            <div key={index} className="flex flex-col items-center justify-center group gap-2 md:pt-10" >
                                <Tech.icon color="var(--white)"  className="transition-transform duration-300 group-hover:scale-125" size={60}/>
                                <span className="text-text-inverse opacity-100 md:opacity-0 transition-opacity duration-300 group-hover:opacity-100">{Tech.name}</span>
                            </div>
                        )
                    })}
                </div>
            </FadeInUpDiv>
        </div>

    )
}


const ExperiencesSection = (
    {
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
    }
) =>{

    const experiences = [
        {
            tag:"Freelance",
            workTitle:"Backend Engineer",
            companyName:"Vibeelo",
            location:"Spain",
            workMode:"Remote",
            dateFrom:new Date("2025-11-12"),
            bulletPoints:[
                "Contributed to a social media platform focused on event sharing, working on core social features including friendship management, blocking system, and community modules.",
                "Analyzed user stories from the backlog and designed UML diagrams and user flows to validate requirements with stakeholders before development.",
                "Developed backend features using Django, implementing friendship logic (requests, acceptance, access control) and user blocking functionality.",
                "Built community management features including group creation, invitations, membership control, and access rules.",
                "Wrote unit and integration tests using Pytest to ensure reliability and maintainability of backend features.",
                "Participated in code reviews through pull requests, reviewing team contributions and improving code quality."
            ],
            skills:[
                "Django","Postgresql",
            ]
        },
        {
            tag:"Internship",
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Full Stack Engineer",
            companyName:"Omnilink",
            location:"Tunisia",
            workMode:"on site",
            dateFrom:new Date("2025-02-12"),
            dateTo:new Date("2025-05-12"),
            bulletPoints:[
                "Built a dedicated AI queue tracking module as a continuation of an AI-powered store analytics platform.",
                "Participated in requirement analysis with stakeholders using UML diagrams, and Agile methods (sprint review, sprint retrospective) to align product expectations",
                "Developed a computer vision model using YOLO and OpenCV to detect queues and count people from camera",
                "Developed a database and a backend system using Django and Postgresql and implemented RestfulAPi, JWT authentification, and role based access control",
                "Developed the frontend using React.js, Material UI, and Chart.js, and implemented the backend API"
            ],
            skills:[
                "Figma","YOLO","OpenCV","Django","Postgresql","React.js","MaterialUI","Chart.js",
            ]
        },
        {
            tag:"Internship",
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Frontend Engineer",
            companyName:"Omnilink",
            location:"Tunisia",
            workMode:"on site",
            dateFrom:new Date("2024-07-12"),
            dateTo:new Date("2024-09-12"),
            bulletPoints:[
                "Designed UI screens in Figma based on product backlog for an AI-powered store analytics platform that displaying insights about customers and employees using camera and sensor data.",
                "Developed reusable components,and frontend prototype using, React.js, Material UI and Char.js",
            ],
            skills:[
                "Figma","React.js","Material UI","Chart.js"
            ]
        },
        {
            tag:"Internship",
            companyImage:{
                src:"/images/experiences-logo/megatel.png",
                alt:"megatel-logo.png",
                width: 95,
                height:70,
            },
            workTitle:"Full Stack Engineer",
            companyName:"Megatel",
            location:"Bulgaria",
            workMode:"Remote",
            dateFrom:new Date("2024-01-01"),
            dateTo:new Date("2024-07-01"),
            bulletPoints:[
                "Designed UI in Figma and defined database schemas for recruitment and quality evaluation modules. ",
                "Built Rest API using Spring Boot and wrote unit and integration using Junit tests for every code that i wrote",
                "Developed the frontend using Next.js and Tailwind CSS and integrated it with backend APIs",
                "Participating in code reviews by creating and reviewing pull requests and giving feedback on team code"
            ],
            skills:[
                "Spring Boot","Next.js","Tailwind CSS","Figma","JUnit","Git"
            ]
        },
    ]

    const formatDateExperience = (dateFrom: Date, dateTo:Date | undefined): string => {
        const dateFromFormated  = dateFrom.toLocaleString("en-US", { month: "short", year: "numeric" });
        const dateToFormated = dateTo?dateTo.toLocaleString("en-US", { month: "short", year: "numeric" }):"Present";
        const endDate = dateTo ?? new Date();

        const monthsBetween =
            (endDate.getFullYear() - dateFrom.getFullYear()) * 12 +
            (endDate.getMonth() - dateFrom.getMonth()) +
            1;
        return `${dateFromFormated} - ${dateToFormated} . ${monthsBetween} mos`;
    }

    return(
        <section className="section-grid section-padding ">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">{translation("section3.header")}</FadeInUpH2>
            <FadeInUpDiv className="section-grid col-span-4 md:col-span-12">
                {experiences.map((experience, index) => {
                    return (
                        <Fragment key={index}>
                            <Card
                                className="col-span-4 cursor-pointer transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
                                modalId={`experience_${index}`}
                                bodyClassName="flex flex-col gap-3"
                            >
                                <Badge badeType="">{experience.tag}</Badge>
                                <div className="flex flex-row items-start gap-4">
                                    {
                                        experience.companyImage ? (
                                            <Avatar
                                                avatarSize={60}
                                                imageSrc={experience.companyImage.src}
                                                imageAlt={experience.companyImage.alt}
                                                imageWidth={experience.companyImage.width}
                                                imageHeight={experience.companyImage.height}
                                            />
                                        ):
                                        (<div className="bg-primary/10 rounded-full p-4 h-15 w-15 flex flex-col items-center justify-center">
                                        <p className="!m-0 !p-0 text-[1.5rem] font-[600]">{experience.companyName.charAt(0)}</p>
                                        </div>)
                                    }
                                    <div className="flex flex-col items-left gap-0 p-0 m-0 ">
                                        <h3 className="card-title m-0! text-[18 px] font-[600]">{experience.workTitle}</h3>
                                        <p className="text-primary p-0 m-0 opacity-100">@{experience.companyName}</p>
                                        <p className="m-0! leading-normal!">{formatDateExperience(experience.dateFrom,experience.dateTo)}</p>
                                        <p className="m-0! leading-normal!">{`${experience.location} - ${experience.workMode}`}</p>
                                    </div>
                                </div>
                                <hr className="opacity-10"/>
                                <div className="flex flex-wrap gap-2">
                                    {experience.skills.map((skill, index) => {
                                        return <Badge key={index}>{skill}</Badge>
                                    })}
                                </div>
                                <CardAction className="flex-1 mt-auto"/>
                            </Card>
                            <Modal modalId={`experience_${index}`} bodyClassName="section-grid" >
                                <div className="col-span-4 flex flex-col items-center justify-center">
                                    {
                                        experience.companyImage ?
                                            (
                                                <Avatar
                                                    avatarSize={80}
                                                    imageSrc={experience.companyImage.src}
                                                    imageAlt={experience.companyImage.alt}
                                                    imageWidth={experience.companyImage.width}
                                                    imageHeight={experience.companyImage.height}
                                                />
                                            )
                                            :
                                            (<div className="bg-primary/10 rounded-full p-4 h-20 w-20 flex flex-col items-center justify-center">
                                                <p className="!m-0 !p-0 text-[1.5rem] font-[600]">{experience.companyName.charAt(0)}</p>
                                            </div>)

                                    }
                                </div>
                                <div className="col-span-8 flex flex-col items-left gap-0 p-0 m-0 ">
                                    <h3 className="card-title m-0! text-[25px] font-[100]">{experience.workTitle}</h3>
                                    <p className="text-primary p-0 m-0 opacity-100">@{experience.companyName}</p>
                                    <p className="m-0! leading-normal!">{formatDateExperience(experience.dateFrom,experience.dateTo)}</p>
                                    <p className="m-0! leading-normal!">{`${experience.location} - ${experience.workMode}`}</p>
                                </div>
                                <hr  className="col-span-12 opacity-10 " />
                                <div className="col-span-12 flex flex-col items-left">
                                    {experience.bulletPoints.map((bulletPoint, index) => {
                                        return (
                                            <div key={index} className="flex flex-row gap-1 items-start">
                                                <div>
                                                    <TbPointFilled size={13} className="mt-[11px] opacity-30"/>
                                                </div>
                                                <p className="p-0 m-0 opacity-100">{bulletPoint}</p>
                                            </div>
                                        )
                                    })}
                                </div>
                                <hr  className="col-span-12 opacity-10 " />
                                <div className="col-span-12 flex flex-wrap gap-2">
                                    {experience.skills.map((skill, index) => {
                                        return <Badge key={index}>{skill}</Badge>
                                    })}
                                </div>
                            </Modal>
                        </Fragment>
                    )
                })}
            </FadeInUpDiv>

        </section>
    )
}

const EducationSection = (
    {
        translation
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
) : ReactElement=>{
    return(
        <section className="section-padding section-grid bg-slate-50">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">
                {translation("section4.header")}
            </FadeInUpH2>
            <FadeInUpDiv className="col-span-4 md:col-span-12 flex flex-col items-center justify-center text-center">
                <Card className="w-fit!" bodyClassName="flex flex-col items-center jutify-center gap-2">
                    <RiGraduationCapFill size={60} className="text-primary" />
                    <h3 className="">Bachelor’s in Software Engineering</h3>
                    <p className=" m-0! leading-normal!">Higher Institute of Computer Science of Mahdia</p>
                    <p className=" m-0! leading-normal! text-primary opacity-100!">Graduated 2024 - 2025</p>
                </Card>
            </FadeInUpDiv>
        </section>
    )
}

const CallToActionSection = (
    {
        translation
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    return(
        <section className="section-grid section-padding">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <h2 className="z-10">{translation("section5.header")}</h2>
                <p className="font-[100] opacity-100 z-10">
                    {translation("section5.description")}
                </p>
                <div className="flex justify-center z-10">
                    <LinkButton href="/contact">{translation("section5.call-to-action")}</LinkButton>
                </div>
            </FadeInUpDiv>
        </section>
    )
}