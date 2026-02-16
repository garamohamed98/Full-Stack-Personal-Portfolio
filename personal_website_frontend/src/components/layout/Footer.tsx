import { FooterRoutes } from "@/lib/routes";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import PartialContactForm from "../forms/PartialContactForm";

const RapidLinks = ({
  className,
}: {
  className: string;
}): React.ReactElement => {
  return (
    <div className={className}>
      <h3>liens rapides</h3>
      <div className="flex flex-col gap-2 mt-4">
        {FooterRoutes.map((route) => (
          <Link key={route.href} href={route.href}>
            <p>{route.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

const ContactInfo = ({
  className,
}: {
  className: string;
}): React.ReactElement => {
  const horizontalAlignStyle = "flex flex-row items-center gap-2";
  const verticalAlignStyle = "flex flex-col gap-2 mt-4";

  return (
    <div className={className}>
      <h3>Contatez-nous</h3>
      <div className={verticalAlignStyle}>
        <div className={horizontalAlignStyle}>
          <FaPhoneAlt className="mt-1" size={15} />
          <span>Téléphone</span>
          <span className=" opacity-100 font-[500]">+216 53 447 620</span>
        </div>
        <div className={horizontalAlignStyle}>
          <MdEmail className="mt-1" size={15} />
          <span>Email: </span>
          <span className=" opacity-100 font-[500]">
            garamohamed9@gmail.com
          </span>
        </div>
        <div className={horizontalAlignStyle}>
          <FaLocationDot className="mt-1" size={15} />
          <span>Adresse: </span>
          <span className=" opacity-100 font-[500]">
            123 Rue Exemple, Ville, Pays
          </span>
        </div>
      </div>
    </div>
  );
};

const ContactUs = ({
  className,
}: {
  className: string;
}): React.ReactElement => {
  return (
    <div className={className}>
      <h3>Écrivez-nous directement</h3>
      <PartialContactForm />
    </div>
  );
};

const Footer = (): React.ReactElement => {
  return (
    <footer className="section-grid section-padding">
      <RapidLinks className="col-span-4" />
      <ContactInfo className="col-span-4" />
      <ContactUs className="col-span-4" />
    </footer>
  );
};

export default Footer;
