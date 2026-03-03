import CurvedSection from "@/components/Sections/CurvedSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import {FaFacebookSquare, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaYoutube} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import {ElementType, ReactElement} from "react";
import CurvedWhiteBlockSection from "@/components/Sections/CurvedWhiteBlockSection";
import ContactForm from "@/components/forms/ContactForm";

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

const ContactDetailsSection = ({
  title,
  description,
  contactInfosData,
}: {
  title: string;
  description: string;
  contactInfosData: { title: string; info: string; Icon: ElementType }[];
}): ReactElement => {
  return (
    <CurvedSection className="section-grid section-padding">
      <div className="col-span-4 md:col-span-8">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="col-span-4 md:col-span-4">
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
      </div>
    </CurvedSection>
  );
};

const SocialMediaSection = ({title}:{title: string}): ReactElement => {
    const SOCIAL_ICONS_SIZE= 40;
    return (
    <section className="section-grid section-padding">
        <div className="col-span-4 md:col-span-12 black-background center-elements p-8 md:p-30 rounded-[50px] text-white">
            <h2 className="">{title}</h2>
            <div className="flex flex-row gap-3 md:gap-15">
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
        </div>
    </section>
    );
};

const ContactFormSection  = (
    {
        title
    }:{
        title: string;
    }
): ReactElement=>{
    return(
        <CurvedWhiteBlockSection className="flex flex-col gap-4">
            <h2>{title}</h2>
            <ContactForm />
        </CurvedWhiteBlockSection>)
}

const Contact = () => {
    const translation = useTranslations("contact");
    const contactInfosData = [
    {
      Icon: FaPhoneAlt,
      title: translation("section1.contact1.title"),
      info: translation("section1.contact1.info"),
    },
    {
      Icon: MdEmail,
      title: translation("section1.contact2.title"),
      info: translation("section1.contact2.info"),
    },
    {
      Icon: FaLocationDot,
      title: translation("section1.contact3.title"),
      info: translation("section1.contact3.info"),
    },
    ];
    return (
        <main>
            <HeroSection
                page={translation("page")}
                header={translation("header")}
                description={translation("description")}
            />
            <ContactDetailsSection
                title={translation("section1.title")}
                description={translation("section1.description")}
                contactInfosData={contactInfosData}
            />
            <SocialMediaSection title={translation("section2.title")} />
            <ContactFormSection title={translation("section3.title")} />
        </main>
    );
};

export default Contact;
