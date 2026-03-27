import CurvedSection from "@/components/Sections/CurvedSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import {FaFacebookSquare, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaYoutube} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import React, {ElementType, ReactElement} from "react";
import CurvedWhiteBlockSection from "@/components/Sections/CurvedWhiteBlockSection";
import ContactForm from "@/components/forms/ContactForm";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import StarsBackground from "@/components/ui/StarsBackground";




const Contact = () => {
    const translation = useTranslations("contact");
    return (
        <main>
            <HeroSection
                page={translation("page")}
                header={translation("header")}
                description={translation("description")}
            />
            <ContactDetailsSection
                translation={translation}
            />
            <ContactFormSection translation={translation}  />
            <SocialMediaSection translation={translation} />
        </main>
    );
};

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
        <div className="flex flex-col md:flex-row justify-center md:justify-start items-center gap-6 text-center md:text-left">
            <div>
                <Icon size={30} />
            </div>
            <div className="w-[200px">
                <h3 className="font-normal text-[1rem] opacity-50">{title}</h3>
                <p className="font-extrabold uppercase text-[1rem] opacity-100">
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
        <CurvedSection className="section-grid section-padding">
            <FadeInUpH2 className="col-span-4 md:col-span-12 text-[3rem] font-[700] text-center md:text-left">
                <span className="text-primary">{translation("section1.title").split(' ')[0] + " "}</span>
                <span>{translation("section1.title").split(' ')[1]}</span>
            </FadeInUpH2>
            <FadeInUpDiv className="col-span-4 md:col-span-8">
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
        </CurvedSection>
    );
};

const ContactFormSection  = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
): ReactElement=>{
    return(
        <section className="section-padding bg-base-200 flex flex-col gap-8">
            <FadeInUpH2 className="text-[3rem] font-[700] text-center md:text-left">
                <span className="text-primary">{translation("section2.title").split(' ')[0] + " "}</span>
                <span>
                    {translation("section2.title").split(' ')[1] + " "}
                    {translation("section2.title").split(' ')[2]}
                </span>
            </FadeInUpH2>
            <CurvedWhiteBlockSection >
                <ContactForm />
            </CurvedWhiteBlockSection>
        </section>
    )
}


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
                    <a href="#">
                        <FaFacebookSquare size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                    <a href="#">
                        <FaInstagram size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                    <a href="#">
                        <FaLinkedinIn size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                    <a href="#">
                        <FaYoutube size={SOCIAL_ICONS_SIZE} color="var(--white)" />
                    </a>
                </div>
            </FadeInUpDiv>
        </section>
    );
};

export default Contact;
