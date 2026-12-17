import { FooterRoutes } from "@/lib/routes";
import Link from "next/link";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import PartialContactForm from "../../features/contact/form/PartialContactForm";
import {ReactElement} from "react";
import {useTranslations} from "next-intl";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";


const Footer = (): ReactElement => {
    const translation = useTranslations("footer");
    return (
        <footer className="section-grid section-padding gap-10 md:gap-5 bg-neutral text-neutral-content text-center md:text-left">
            <RapidLinks className="col-span-4" translation={translation}/>
            <ContactInfo className="col-span-4" translation ={translation}/>
            <ContactUs className="col-span-4" translation={translation}/>
            <hr className="col-span-4 md:col-span-12 opacity-10"/>
            <Copyright className="col-span-4 md:col-span-12" />
        </footer>
    );
};

export default Footer;


const RapidLinks = (
    {
        className,
        translation,
    }: {
        className: string;
        translation: ReturnType<typeof useTranslations>;
}): ReactElement => {
    const routesTranslations = useTranslations("routes");
    return (
        <div className={className}>
            <h3>{translation("section1.title")}</h3>
            <div className="flex flex-wrap md:flex-col gap-4 md:gap-2 mt-4 justify-center md:justify-left">
                {FooterRoutes.map((route) => (
                    <Link key={route.href} href={route.href}>
                        <p>{routesTranslations(route.label)}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

const ContactInfo = (
    {
        className,
        translation,
    }: {
        className: string;
        translation: ReturnType<typeof useTranslations>;
    }
): ReactElement => {
    const horizontalAlignStyle = "flex flex-row items-center gap-2";

    return (
        <div className={`${className} flex flex-col gap-10 md:gap-3`}>
            <div className="flex flex-col gap-3 items-center md:items-start">
                <h3>{translation("section2.title")}</h3>
                <div className="flex flex-col gap-2">
                    <div className={horizontalAlignStyle}>
                        <MdEmail className="mt-1" size={15} />
                        <span>{translation("section2.email")}: </span>
                        <span className=" opacity-100 font-[500]">
                        garamohamed9@gmail.com
                    </span>
                    </div>
                    <div className={horizontalAlignStyle}>
                        <FaLocationDot className="mt-1" size={15} />
                        <span>{translation("section2.address")}: </span>
                        <span className=" opacity-100 font-[500]">
                        Tunisia
                    </span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3 items-center md:items-start">
                <h3>{translation("section3.title")}</h3>
                <div className="flex flex-col gap-2">
                    <div className={horizontalAlignStyle}>
                        <FaGithub className="mt-1" size={15} />
                        <span>{translation("section3.github")}: </span>
                        <a href="https://github.com/garamohamed98" target="_blank" rel="noopener noreferrer" className=" opacity-100 font-[500]">
                            garamohamed98
                        </a>
                    </div>
                    <div className={horizontalAlignStyle}>
                        <FaLinkedinIn className="mt-1" size={15} />
                        <span>{translation("section3.LinkedIn")}: </span>
                        <a href="https://www.linkedin.com/in/gara-mohamed-62516419a/" target="_blank" rel="noopener noreferrer" className=" opacity-100 font-[500]">
                            Gara Mohamed
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ContactUs = (
    {
        className,
        translation
    }: {
        className: string;
        translation: ReturnType<typeof useTranslations>;
}): ReactElement => {
    return (
        <div className={`${className} flex flex-col gap-2`}>
            <h3>{translation("section4.title")}</h3>
            <PartialContactForm />
        </div>
    );
};

const Copyright =(
    {
        className,
    }:{
        className: string;
    }
): ReactElement =>{
    return (
        <div className={`${className} flex flex-col items-center justify-center w-full opacity-50`}>
            <span className="font-[100] text-[16px]">©2026 Designed & developed by Mohamed Gara</span>
        </div>
    )
}

