"use client";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";
import { MouseEvent, useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";

const NavItems = ({
  onItemClick,
}: {
  onItemClick?: () => void;
}): React.ReactElement => {
  const pathname = usePathname();
  const t = useTranslations("topbar");
  const itemStyle =
    "text-white hover:text-active-red active:text-red h-10 md:h-auto py-2 md:py-0";
  const items = [
    { id: 1, href: "/", label: "home" },
    { id: 2, href: "/about", label: "about" },
    { id: 3, href: "/services", label: "services" },
    { id: 4, href: "/contact", label: "contact" },
  ];

  const handleOnClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onItemClick?.();
  };

  return (
    <>
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <li key={item.id}>
            <Link
              href={item.href}
              className={`${itemStyle} ${isActive ? "!text-active-red" : ""}`}
              onClick={handleOnClick}
            >
              {t(item.label)}
            </Link>
          </li>
        );
      })}
    </>
  );
};

const SocialLinks = (): React.ReactElement => {
  return (
    <>
      <a href="#">
        <FaFacebookSquare size={20} color="var(--white)" />
      </a>
      <a href="#">
        <FaInstagram size={20} color="var(--white)" />
      </a>
      <a href="#">
        <FaLinkedinIn size={20} color="var(--white)" />
      </a>
      <a href="#">
        <FaYoutube size={20} color="var(--white)" />
      </a>
    </>
  );
};

const TopBar = ({
  onMenuClick,
}: {
  onMenuClick: () => void;
}): React.ReactElement => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarStyle = `
  px-6 py-4 md:my-12 mx-[var(--page-margin-x)] my-0 
  flex justify-between align-items items-center 
  ${
    isScrolled
      ? "bg-[rgb(25_27_31_/_70%)]  backdrop-blur-[4.5px] drop-shadow-[0_5px_5px_rgba(0,0,0,0.25)]"
      : "bg-transparent"
  }
  md:border md:border-white md:rounded-[40px] `;

  const hamburgerButtonStyle = `block md:hidden w-10 h-10 flex justify-center py-2 active:bg-white-shadow rounded-[50%]`;

  const navItemStyle = `hidden md:flex gap-8`;

  const socialLinkStyle = `hidden md:flex items-center gap-3`;

  const handleOnHamburgerClick = () => {
    onMenuClick();
  };

  return (
    <div className={`${navbarStyle}`}>
      <div className={hamburgerButtonStyle} onClick={handleOnHamburgerClick}>
        <GiHamburgerMenu size={20} color="var(--white)" />
      </div>
      <Link href="/">
        <Image
          src="/logo-tneventsandpub.svg"
          alt="tnEventsAndPub logo"
          width={68}
          height={47}
          priority
        />
      </Link>
      <ul className={navItemStyle}>
        <NavItems />
      </ul>
      <div className={socialLinkStyle}>
        <SocialLinks />
      </div>
    </div>
  );
};

const SideBar = ({
  isOpen,
  onCrossClick,
  onItemClick,
}: {
  isOpen: Boolean;
  onCrossClick: () => void;
  onItemClick: () => void;
}): React.ReactElement => {
  const handleOnCrossClick = () => {
    onCrossClick();
  };

  const handleOnItemCLick = () => {
    onItemClick();
  };

  return (
    <div
      className={` fixed bg-background flex flex-col justify-between top-0 left-0 h-[100%] w-[80%] p-10 transition-all duration-500 ease-in-out  ${
        isOpen ? " translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="w-[100%] flex justify-end">
        <div
          className="w-10 h-10 flex justify-center py-1 active:bg-white-shadow rounded-[50%]"
          onClick={onCrossClick}
        >
          <RxCross2 size={30} color="var(--white)" />
        </div>
      </div>
      <ul className="flex flex-col gap-8 grow py-10">
        <NavItems onItemClick={handleOnItemCLick} />
      </ul>
      <div className="flex flex-raw justify-between items-centers">
        <SocialLinks />
      </div>
    </div>
  );
};

const Navigation = (): React.ReactElement => {
  const [barIsOpen, setBarIsOpen] = useState(false);

  const handleOnCrossClick = () => {
    setBarIsOpen(false);
  };

  const handleOnMenuClick = () => {
    setBarIsOpen(true);
  };

  const handleOnItemClick = () => {
    setBarIsOpen(false);
  };
  return (
    <header className="z-[9999] fixed left-0 right-0 ">
      <TopBar onMenuClick={handleOnMenuClick} />
      <SideBar
        isOpen={barIsOpen}
        onItemClick={handleOnItemClick}
        onCrossClick={handleOnCrossClick}
      />
    </header>
  );
};
export default Navigation;
