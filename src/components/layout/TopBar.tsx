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
    "hover:text-active-red active:text-red-500 h-10 md:h-auto py-2 md:py-0";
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
              className={`${itemStyle} ${isActive ? "text-active-red" : null}`}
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
    </>
  );
};

const TopBar = (): React.ReactElement => {
  const [barIsOpen, setBarIsOpen] = useState(false);

  const closeSideBar = () => {
    setBarIsOpen(false);
  };

  const openSideBar = () => {
    setBarIsOpen(true);
  };

  const onItemClick = () => {
    setBarIsOpen(false);
  };

  return (
    <header className="z-999  md:border md:border-white md:rounded-[40px] px-6 py-4 md:my-12 mx-[var(--page-margin-x)] my-0 fixed left-0 right-0 flex items-center justify-between align-items">
      <div
        className="block md:hidden w-10 h-10 flex justify-center py-2 active:bg-white-shadow rounded-[50%]"
        onClick={() => {
          openSideBar();
        }}
      >
        <GiHamburgerMenu size={20} />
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
      <ul className="hidden md:flex gap-8">
        <NavItems />
      </ul>
      <div className="hidden md:flex items-center gap-3">
        <SocialLinks />
      </div>
      <div
        className={` fixed bg-background flex flex-col justify-between top-0 left-0 h-[100%] w-[80%] p-10 transition-all duration-500 ease-in-out  ${
          barIsOpen ? " translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="w-[100%] flex justify-end">
          <div
            className="w-10 h-10 flex justify-center py-1 active:bg-white-shadow rounded-[50%]"
            onClick={() => {
              closeSideBar();
            }}
          >
            <RxCross2 size={30} />
          </div>
        </div>
        <ul className="flex flex-col gap-8 grow py-10">
          <NavItems onItemClick={onItemClick} />
        </ul>
        <div className="flex flex-raw justify-between items-centers">
          <SocialLinks />
        </div>
      </div>
    </header>
  );
};
export default TopBar;
