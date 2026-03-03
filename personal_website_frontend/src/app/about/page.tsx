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
      <AboutSection
        translation={translation}
      />
      <AboutMeSection
        header={translation("section1.header")}
        description={[
          translation("section1.description.p1"),
          translation("section1.description.p2"),
        ]}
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

const AboutSection = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
)=>{
    return(
        <HeroSection>
            <div className="w-full grid grid-cols-12 md:text-left animate-fadeIn">
                <div className="col-span-12 md:col-span-8 flex flex-col gap-10 py-8 text-center md:text-left">
                    <div className="flex  flex-col gap-2">
                        <div className="flex flex-col md:flex-row gap-2 items-center">
                            <p className="animate-fadeUp text-text-inverse md:font-[600]! opacity-100! text-[3rem] md:text-[4rem]! mb-0!">{translation("salutation")}</p>
                            <h2 className=" animate-fadeUp text-primary font-[600]! text-[3rem] md:text-[4rem]! mb-0!">{translation("introducing-name")}</h2>
                        </div>
                        <div className="flex justify-center  md:hidden animate-fadeUp">
                            <Image src={"/images/personal-image.png"} width={400} height={450} alt={"personal -image"} />
                        </div>
                        <div className="w-full h-[1px] bg-primary animate-grow" />
                        <div className="flex w-full justify-end">
                            <p className="text-primary font-[400]! opacity-100! text-[1rem]! mb-0! animate-fadeDown">{translation("introducing-job-description")}</p>
                        </div>
                    </div>
                    <p className="text-text-inverse font-[400]! opacity-50! text-[1rem] mb-0!">{translation("about-paragraph")}</p>
                    <div className="flex flex-row gap-8 animate-fadeIn justify-center md:justify-start">
                        <Button className="btn-outline w-[8rem]" >{translation("call-to-action-1")}</Button>
                        <Button className="w-[8rem]" >{translation("call-to-action-2")}</Button>
                    </div>
                </div>
                <div className="col-span-4 flex justify-end hidden md:block ">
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
    }: {
    header: string;
    description: string[];
    }
): React.ReactElement => {
    return (
        <CurvedSection className="section-grid section-padding">
            <div className="flex flex-col text-center md:text-left col-span-6 md:col-span-6 h-full ">
                <h2 className="col-span-4 md:col-span-12 text-center md:text-left">
                    {header}
                </h2>
                <div >
                    <p className="serif-text">{description[0]}</p>
                    <p>{description[1]}</p>
                </div>
            </div>
            <div className="col-span-6 ">
                <CurvedImage
                    width={3288}
                    height={2466}
                    src="/images/sousse-tunisie.jpg"
                    alt="sousse tunisie image"
                />
            </div>
        </CurvedSection>
    );
};
