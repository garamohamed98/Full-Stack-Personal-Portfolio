"use client";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

const TopBar = () => {
  const t = useTranslations("topbar");
  const pathname = usePathname();

  const navItems = [
    { id: 1, href: "/", label: "home" },
    { id: 2, href: "/about", label: "about" },
    { id: 3, href: "/services", label: "services" },
    { id: 4, href: "/contact", label: "contact" },
  ];

  return (
    <header className="border border-white rounded-[30px] px-6 p-3  my-8 mx-[var(--page-margin-x)] fixed left-0 right-0 flex items-center justify-between">
      <Link href="/">
        <Image
          src="/logo-tneventsandpub.svg"
          alt="tnEventsAndPub logo"
          width={68}
          height={47}
          priority
        />
      </Link>
      <ul className="flex gap-8">
        {navItems.map((navItem) => {
          const isActive = pathname === navItem.href;

          return (
            <li
              key={navItem.id}
              className={`navigation ${isActive ? "text-active-red" : null}`}
            >
              <Link href={navItem.href}>{t(navItem.label)}</Link>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center gap-3">
        <a href="#">
          <FaFacebookSquare size={20} />
        </a>
        <a href="#">
          <FaInstagram size={20} />
        </a>
        <a href="#">
          <FaLinkedinIn size={20} />
        </a>
        <a href="#">
          <FaYoutube size={20} />
        </a>
      </div>
    </header>
  );
};
export default TopBar;
