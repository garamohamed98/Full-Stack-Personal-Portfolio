import { ServiceCarousel } from "@/components/features";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedCard from "@/components/ui/CurvedCard";
import LinkButton from "@/components/ui/LinkButton";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, {Fragment, ReactElement} from "react";
import Button from "@/components/ui/Button";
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
import { LuGraduationCap } from "react-icons/lu";





const ServiceCarouselSection = ({
  header,
  linkButton,
}: {
  header: string;
  linkButton: string;
}): React.ReactElement => {
  return (
    <section className="section-grid section-padding ">
      <h2 className="col-span-4 md:col-span-8 text-center md:text-left ">
        {header}
      </h2>
      <div className="col-span-4 flex justify-center md:justify-end py-3.5">
        <LinkButton href="/services">{linkButton}</LinkButton>
      </div>
      <div className="col-span-4 md:col-span-12  flex justify-center">
        <ServiceCarousel />
      </div>
    </section>
  );
};

const TeamSection = ({
  header,
  employer1,
  employer2,
  employer3,
}: {
  header: string;
  employer1: {
    title: string;
    name: string;
  };
  employer2: {
    title: string;
    name: string;
  };
  employer3: {
    title: string;
    name: string;
  };
}): React.ReactElement => {
  return (
    <section className="section-grid section-padding">
      <h2 className="col-span-4 md:col-span-12 text-black text-center md:text-left">
        {header}
      </h2>
      <div className="col-span-4">
        <CurvedCard>
          <div className="flex flex-col gap-0">
            <p>{employer1.title}</p>
            <p className="font-extrabold uppercase text-[1.3rem] opacity-100">{employer2.name}</p>
            <div className="relative h-70 w-auto">
              <Image
                src={"/images/employer1-image.png"}
                alt="emplyer1 image"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </CurvedCard>
      </div>
      <div className="col-span-4 ">
        <CurvedCard>
          <div className="flex flex-col gap-0">
            <p>{employer2.title}</p>
            <p className="font-extrabold uppercase text-[1.3rem] opacity-100">{employer2.name}</p>
            <div className="relative h-70 w-auto">
              <Image
                src={"/images/employer2-image.png"}
                alt="emplyer2 image"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </CurvedCard>
      </div>
      <div className="col-span-4">
        <CurvedCard>
          <div className="flex flex-col gap-0">
            <p>{employer3.title}</p>
            <p className="font-extrabold uppercase text-[1.3rem] opacity-100">{employer3.name}</p>
            <div className="relative h-70 w-auto">
              <Image
                src={"/images/employer2-image.png"}
                alt="emplyer2 image"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </CurvedCard>
      </div>
    </section>
  );
};

const ContactSection = ({
  header,
  description,
  actionButton,
}: {
  header: string;
  description: string;
  actionButton: string;
}): React.ReactElement => {
  return (
    <section className="section-grid section-padding">
      <div className="col-span-4 md:col-span-12 black-background center-elements p-8 md:p-30 rounded-[50px] text-white">
        <h2 className="">{header}</h2>
        <p className="font-[100] opacity-100">
          {description}
        </p>
        <div className="flex justify-center">
          <LinkButton href="/contact">{actionButton}</LinkButton>
        </div>
      </div>
    </section>
  );
};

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
        <Experience
            translation={translation}
        />
        <Education
            translation={translation}
        />
      <ServiceCarouselSection
        header={translation("section2.header")}
        linkButton={translation("section2.action-button")}
      />
      <TeamSection
        header={translation("section3.header")}
        employer1={{
          title: translation("section3.employer1.title"),
          name: translation("section3.employer1.name"),
        }}
        employer2={{
          title: translation("section3.employer2.title"),
          name: translation("section3.employer2.name"),
        }}
        employer3={{
          title: translation("section3.employer3.title"),
          name: translation("section3.employer3.name"),
        }}
      />
      <ContactSection
        header={translation("section4.header")}
        description={translation("section4.description")}
        actionButton={translation("section4.action-button")}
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
        <HeroSection>
            <div className="section-grid text-center md:text-left animate-fadeIn items-center gap-10 ">
                <div className="col-span-4 md:col-span-8 flex flex-col gap-4">
                    <h1 className="animate-fadeUp flex flex-col gap-4 md:gap-10 md:font-bold! leading-none text-[4rem] md:text-[5.5rem]!">
                        <span className="text-text-inverse">{translation("salutation")}</span>
                        <span className="text-primary">{translation("introducing-name")}</span>
                    </h1>
                    <div className="flex justify-center  md:hidden animate-fadeUp">
                        <Image src={"/images/personal-image.png"} width={400} height={450} alt={"personal -image"} />
                    </div>
                    <div className="w-full h-[1.5px] bg-primary animate-grow opacity-30!" />
                    <div className="flex w-full justify-end">
                        <p className="text-text-inverse font-[400]! opacity-100! text-[1.5rem]! mb-0! animate-fadeDown">A software engineer</p>
                    </div>
                </div>
                <div className="col-span-4 justify-end hidden md:block ">
                    <Image src={"/images/personal-image.png"} width={400} height={450} alt={"personal -image"} />
                </div>
            </div>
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
        <CurvedSection className="section-grid section-padding items-center">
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
        <div className="section-grid section-padding bg-slate-50 ">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements rounded-[20px] ">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <div className="py-10 z-10 px-10 md:px-20 w-full md:w-fit rounded-[20px] flex flex-wrap md:flex-row gap-10 md:gap-20" >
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


const Experience = (
    {
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
    }
) =>{

    const experiences = [
        {
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Software Engineer",
            companyName:"omnilink",
            location:"tunisia",
            workMode:"on site",
            dateFrom:new Date("2023-11-12"),
            dateTo:new Date("2024-11-12"),
            bulletPoints:[
                "Worked in an agile team collaborating in retrospective ",
                "Understanding user stories and designing interfaces based on the requirements using figma",
                "Building components a frontend prototype interface using React and Material UI",
            ],
            skills:[
                "Next.js","Spring Boot","Tailwind CSS"
            ]
        },
        {
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Software Engineer",
            companyName:"omnilink",
            location:"tunisia",
            workMode:"on site",
            dateFrom:new Date("2023-11-12"),
            dateTo:new Date("2024-11-12"),
            bulletPoints:[
                "Worked in an agile team collaborating in retrospective ",
                "Understanding user stories and designing interfaces based on the requirements using figma",
                "Building components a frontend prototype interface using React and Material UI",
            ],
            skills:[
                "Next.js","Spring Boot","Tailwind CSS"
            ]
        },
    ]

    const formatDateExperience = (dateFrom: Date, dateTo:Date): string => {
        const dateFromFormated  = dateFrom.toLocaleString("en-US", { month: "short", year: "numeric" });
        const dateToFormated = dateTo.toLocaleString("en-US", { month: "short", year: "numeric" })
        const monthsBetween =  (dateTo.getFullYear() - dateFrom.getFullYear()) * 12 +( dateTo.getMonth() - dateFrom.getMonth()) + 1; // +1 to include start month
        return `${dateFromFormated} - ${dateToFormated} . ${monthsBetween} mos`;
    }

    return(
        <section className="section-grid section-padding">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">{translation("section3.header")}</FadeInUpH2>
            <FadeInUpDiv className="section-grid col-span-4 md:col-span-12">
                {experiences.map((experience, index) => {
                    return (
                        <Fragment key={index}>
                            <Card
                                className="col-span-4 transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-md"
                                modalId={`experience_${index}`}
                            >
                                <div className="flex flex-row items-start gap-4">
                                    <Avatar
                                        avatarSize={16}
                                        imageSrc={experience.companyImage.src}
                                        imageAlt={experience.companyImage.alt}
                                        imageWidth={experience.companyImage.width}
                                        imageHeight={experience.companyImage.height}
                                    />
                                    <div className="flex flex-col items-left gap-0 p-0 m-0 ">
                                        <h3 className="card-title m-0! text-[16px]">{experience.workTitle}</h3>
                                        <Badge>@{experience.companyName}</Badge>
                                        <p className="m-0! leading-normal!">{formatDateExperience(experience.dateFrom,experience.dateTo)}</p>
                                        <p className="m-0! leading-normal!">{`${experience.location} - ${experience.workMode}`}</p>
                                    </div>
                                </div>
                                <CardAction>View details</CardAction>
                            </Card>
                            <Modal modalId={`experience_${index}`} className="section-grid p-3">
                                <div className="col-span-4 flex flex-col items-center justify-center">
                                    <Avatar
                                        avatarSize={20}
                                        imageSrc={experience.companyImage.src}
                                        imageAlt={experience.companyImage.alt}
                                        imageWidth={experience.companyImage.width}
                                        imageHeight={experience.companyImage.height}
                                    />
                                </div>
                                <div className="col-span-8 flex flex-col items-left gap-0 p-0 m-0 ">
                                    <h3 className="card-title m-0! text-[16px]">{experience.workTitle}</h3>
                                    <Badge>@{experience.companyName}</Badge>
                                    <p className="m-0! leading-normal!">{formatDateExperience(experience.dateFrom,experience.dateTo)}</p>
                                    <p className="m-0! leading-normal!">{`${experience.location} - ${experience.workMode}`}</p>
                                </div>
                                <hr  className="col-span-12 opacity-10 " />
                                <div className="col-span-12 flex flex-col items-left">
                                    {experience.bulletPoints.map((bulletPoint, index) => {
                                        return (
                                            <div key={index} className="flex flex-row gap-1 items-start">
                                                <div>
                                                    <TbPointFilled size={16} className="mt-2.5 opacity-50"/>
                                                </div>
                                                <p>{bulletPoint}</p>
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

const Education = (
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