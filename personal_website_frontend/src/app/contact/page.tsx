import CurvedSection from "@/components/Sections/CurvedSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import {FaFacebookSquare, FaGithub, FaInstagram, FaLinkedinIn, FaYoutube} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import React, {ElementType, ReactElement} from "react";
import CurvedWhiteBlockSection from "@/components/Sections/CurvedWhiteBlockSection";
import ContactForm from "@/components/forms/ContactForm";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import StarsBackground from "@/components/ui/StarsBackground";
import {CardContent} from "@/components/ui/Card";




const Contact = () => {
    const translation = useTranslations("contact");
    return (
        <main>
            <HeaderSection translation={translation}/>
            <ContactDetailsSection
                translation={translation}
            />
            <SocialMediaSection translation={translation} />
        </main>
    );
};

const HeaderSection = (
    {
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
    }
) => {
    return(
        <section className="relative hero-padding flex flex-col  text-neutral-content items-center section-padding text-center " >
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
            <h1 className="text-4xl font-bold md:text-6xl tracking-tight ">
                Let's Work
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"> Together</span>
            </h1>
            <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8">
                {translation("description")}
            </p>
        </section>
    )
}

const ContactInfoItem = ({
                             title,
                             info,
                             Icon,
                         }: {
    title: string;
    info: string;
    Icon: ElementType;
}): ReactElement => {
    return (
        <div className="flex flex-col md:flex-row justify-center md:justify-start items-center gap-6 text-center md:text-left py-4 text-primary">
            <div className="bg-primary/20 p-4 rounded rounded-full border border-primary">
                <Icon size={20} />
            </div>
            <div className="w-full">
                <h3 className="font-normal text-sm text-muted-foreground ">{title}</h3>
                <p className="font-bold  text-xl opacity-100">
                    {info}
                </p>
            </div>
        </div>
    );
};

const ContactDetailsSection = (
    {
        translation,
    }: {
        translation: ReturnType<typeof useTranslations>;
}): ReactElement => {
    const contactInfosData = [
        {
            Icon: MdEmail,
            title: translation("section1.contact1.title"),
            info: translation("section1.contact1.info"),
        },
        {
            Icon: FaLocationDot,
            title: translation("section1.contact2.title"),
            info: translation("section1.contact2.info"),
        },
    ];

    return (
        <CurvedSection className=" section-padding">
            <CurvedWhiteBlockSection bodyClassName="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 md:px-50"  animate={false}>
                <div className="flex flex-col gap-4">
                    <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">
                        <span className="text-primary">{translation("section1.title").split(' ')[0] + " "}</span>
                        <span>{translation("section1.title").split(' ')[1]}</span>
                    </FadeInUpH2>
                    <FadeInUpDiv className="col-span-4 md:col-span-8 text-center md:text-left">
                        <p>{translation("section1.description")}</p>
                    </FadeInUpDiv>
                    <FadeInUpDiv className="col-span-4 md:col-span-4">
                        {contactInfosData.map((contactInfo, index) => {
                            return (
                                <ContactInfoItem
                                    key={index}
                                    title={contactInfo.title}
                                    info={contactInfo.info}
                                    Icon={contactInfo.Icon}
                                />
                            );
                        })}
                    </FadeInUpDiv>
                </div>
                <div className="flex flex-col gap-4">
                    <ContactForm />
                </div>
            </CurvedWhiteBlockSection>
        </CurvedSection>
    );
};


const SocialMediaSection = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
): ReactElement => {
    const SOCIAL_ICONS_SIZE= 40;
    return (
        <section className=" section-padding">
            <FadeInUpDiv className="relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <h2 className="z-10 text-[3rem] font-[700] ">{translation("section3.title")}</h2>
                <div className="z-10 flex flex-row gap-3 md:gap-10">
                    <a href="https://github.com/garamohamed98" target="_blank">
                        <FaGithub size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                    <a href="https://www.linkedin.com/in/gara-mohamed-62516419a/" target="_blank">
                        <FaLinkedinIn size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                </div>
            </FadeInUpDiv>
        </section>
    );
};

export default Contact;
