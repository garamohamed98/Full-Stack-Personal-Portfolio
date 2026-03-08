import { ServiceCarousel } from "@/components/features";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedCard from "@/components/ui/CurvedCard";
import CurvedImage from "@/components/ui/CurvedImage";
import LinkButton from "@/components/ui/LinkButton";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import Button from "@/components/ui/Button";
import { BiLogoSpringBoot } from "react-icons/bi";
import { RiNextjsFill } from "react-icons/ri";
import { DiDjango } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiPostgresql } from "react-icons/di";
import StarsBackground from "@/components/ui/StarsBackground";
import { IoIosArrowForward } from "react-icons/io";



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
            header={translation("section1.header")}
            description={[
                translation("section1.description.p1"),
                translation("section1.description.p2"),
            ]}
        />
        <SkillsSection />
        <Experience />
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
)=>{
    return(
        <HeroSection>
            <div className="section-grid text-center md:text-left animate-fadeIn items-center gap-10 ">
                <div className="col-span-4 md:col-span-8 flex flex-col gap-4">
                    <h1 className="flex flex-col gap-4 md:gap-10 leading-none">
                        <span className="animate-fadeUp text-text-inverse md:font-bold! text-[4rem] md:text-[5.5rem]!">{translation("salutation")}</span>
                        <span className="animate-fadeUp text-primary font-bold! text-[4rem] md:text-[5.5rem]! ">{translation("introducing-name")}</span>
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
        header,
        description,
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
        header: string;
        description: string[];
    }
): React.ReactElement => {
    return (
        <CurvedSection className="section-grid section-padding items-center">
            <div className="flex flex-col text-center md:text-left col-span-6 md:col-span-6 gap-5 ">
                <h2 className="col-span-4 md:col-span-12 text-center md:text-left">
                    <span className="text-black font-bold text-[3rem] opacity-100!">{translation("section1.header").split(' ')[0] + " "}</span>
                    <span className="text-primary  font-bold text-[3rem] opacity-100!">{translation("section1.header").split(' ')[1]}</span>
                </h2>
                <div >
                    <p className="serif-text">{description[0]}</p>
                    <p>{description[1]}</p>
                </div>
                <div className="flex flex-row gap-8 animate-fadeIn justify-center md:justify-start">
                    <Button className="btn-outline w-32">View My Work</Button>
                    <Button className="w-32">Contact Me</Button>
                </div>
            </div>
            <div className="col-span-6 ">
                <Image
                    width={750}
                    height={500}
                    src="/images/space-programming.svg"
                    alt="space programming image"
                />
            </div>
        </CurvedSection>
    );
};

const SkillsSection = ()=>{

    const techs = [
        BiLogoSpringBoot,
        RiNextjsFill,
        DiDjango,
        RiTailwindCssFill,
        DiPostgresql
    ]

    return(
        <div className="section-grid section-padding">
            <div className="col-span-12 relative overflow-hidden center-elements rounded-[20px] ">
                <StarsBackground className="absolute inset-0 -z-2 w-full h-full" />
                <div className=" py-10 px-10 md:px-20 w-full md:w-fit rounded-[20px] flex flex-wrap md:flex-row gap-10 md:gap-20" >
                    {techs.map((Tech, index) => <Tech key={index} color="var(--white)" size={60}/>)}
                </div>
            </div>
        </div>

    )
}


const Experience = () =>{
    return(
        <div className="section-grid section-padding">
            <h2 className="col-span-12 text-[3rem] font-[700]">Experience</h2>
                <div className="col-span-12 md:col-span-4 card w-full bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className="flex flex-row items-start gap-4">
                            <div className="avatar">
                                <div className="w-16 rounded-full p-2 shadow-sm">
                                    <Image src="/logos/omnilink-logo.png" alt="omnilink-logo" width={52} height={45} className="object-contain" />
                                </div>
                            </div>
                            <div className="flex flex-col items-left gap-0 p-0 m-0 ">
                                <h2 className="card-title m-0! text-[16px]">Software engineer, internship</h2>
                                <span className="badge badge-sm badge-primary">@omnilink</span>
                                <p className="m-0! leading-normal!">Feb 2024 - may 2020 . 4 mos</p>
                                <p className="m-0! leading-normal!">Tunisia - on site</p>
                            </div>
                        </div>
                        <div className="justify-end card-actions">
                            <div className="badge badge-outline badge-primary"><div>View details</div><IoIosArrowForward /> </div>
                        </div>
                    </div>
                </div>
            <div className="col-span-12 md:col-span-4 card w-full bg-base-100 shadow-sm">
                <div className="card-body">
                    <div className="flex flex-row items-start gap-4">
                        <div className="avatar">
                            <div className="w-16 rounded-full p-2 shadow-sm">
                                <Image src="/logos/omnilink-logo.png" alt="omnilink-logo" width={52} height={45} className="object-contain" />
                            </div>
                        </div>
                        <div className="flex flex-col items-left gap-0 p-0 m-0 ">
                            <h2 className="card-title m-0! text-[16px]">Software engineer, internship</h2>
                            <span className="badge badge-sm badge-primary">@omnilink</span>
                            <p className="m-0! leading-normal!">Feb 2024 - may 2020 . 4 mos</p>
                            <p className="m-0! leading-normal!">Tunisia - on site</p>
                        </div>
                    </div>
                    <div className="justify-end card-actions">
                        <div className="badge badge-outline badge-primary"><div>View details</div><IoIosArrowForward /> </div>
                    </div>
                </div>
            </div><div className="col-span-12 md:col-span-4 card w-full bg-base-100 shadow-sm">
            <div className="card-body">
                <div className="flex flex-row items-start gap-4">
                    <div className="avatar">
                        <div className="w-16 rounded-full p-2 shadow-sm">
                            <Image src="/logos/omnilink-logo.png" alt="omnilink-logo" width={52} height={45} className="object-contain" />
                        </div>
                    </div>
                    <div className="flex flex-col items-left gap-0 p-0 m-0 ">
                        <h2 className="card-title m-0! text-[16px]">Software engineer, internship</h2>
                        <span className="badge badge-sm badge-primary">@omnilink</span>
                        <p className="m-0! leading-normal!">Feb 2024 - may 2020 . 4 mos</p>
                        <p className="m-0! leading-normal!">Tunisia - on site</p>
                    </div>
                </div>
                <div className="justify-end card-actions">
                    <div className="badge badge-outline badge-primary"><div>View details</div><IoIosArrowForward /> </div>
                </div>
            </div>
        </div>

        </div>
    )
}