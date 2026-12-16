"use client";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";
import React, {MouseEvent, useEffect, useRef, useState} from "react";
import { RxCross2 } from "react-icons/rx";
import Avatar from "@/components/ui/Avatar";
import { useLenis } from "lenis/react";
import Link from "next/link";
import {Routes} from "@/lib/routes";
import {cn} from "cn";
import {buttonVariants} from "@/components/ui/Button";
import {Calendar} from "lucide-react";

const NavItems = ({
                    onItemClick,
                  }: {
  onItemClick?: () => void;
}): React.ReactElement => {
  const pathname = usePathname();
  const t = useTranslations("topbar");

  const handleOnClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onItemClick?.();
  };

  return (
      <>
        {Routes.map((item,index) => {
          const isActive = pathname === item.href;

          return (
              <li key={index}>
                <Link
                    href={item.href}
                    className={
                  `text-white transition-colors duration-300 hover:text-primary active:text-primary h-10 md:h-auto py-2 md:py-0
                  
                  group
                  ${isActive ? "!text-primary" : ""}`}
                    onClick={handleOnClick}
                >
                  <div className="flex flex-col items-center w-fit">
                    <span>{t(item.label)}</span>
                    <div className="transition-[width,opacity] opacity-0 duration-300 w-[1px] bg-primary h-[1px] group-hover:w-full group-hover:opacity-100" />
                  </div>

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
        <a href="https://github.com/garamohamed98" target="_blank" className="transition-transform duration-300 hover:scale-125">
          <FaGithub size={20} color="var(--white)" />
        </a>
        <a href="https://www.linkedin.com/in/gara-mohamed-62516419a/" target="_blank" className="hover:scale-125">
          <FaLinkedinIn size={20} color="var(--white)" />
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
  const [isMobile, setIsMobile] = useState(false);
  const minMargin = 0;
  const maxMargin = 10;
  const [margin, setMargin] = useState(10);
  const topMin = 0; // rem
  const topMax = 3; // rem
  const [topMargin,setTopMargin] = useState(topMax)
  const roundedMin = 0;
  const roundedMax = 40;
  const [rounded,setRounded] = useState(roundedMax);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useLenis(({scroll, velocity}) => {
    const isMoving = Math.abs(velocity) > 0;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (isMoving ) {
      setIsScrolled(prev => prev ? prev : true);
    } else if (!isMoving) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setIsScrolled(scroll > 40);
      }, 100);
    }


    if (isMobile) return;
    const newMargin = Math.max(
        minMargin,
        Math.min(maxMargin, maxMargin - (scroll / 200) * (maxMargin - minMargin )),
    );
    const newTopMargin = Math.max(
        topMin,
        Math.min(topMax - (scroll / 200) * (topMax - topMin))
    );
    const newRounded = Math.max(
        roundedMin,
        Math.min(roundedMax - (scroll / 200) * (roundedMax - roundedMin))
    );
    if(newMargin != margin){
      setMargin(newMargin);
    }
    if(newTopMargin != topMargin){
      setTopMargin(newTopMargin);
    }
    if(newRounded != rounded){
      setRounded(newRounded)
    }
  })



  const navbarStyle = `
  py-4 md:my-12 my-0 
  flex justify-between align-items items-center 
  transition-colors duration-800 ease-in-out
  ${
      isScrolled
          ? "bg-[rgb(11_8_9_/_70%)]  backdrop-blur-[4.5px] drop-shadow-[0_5px_5px_rgba(0,0,0,0.25)]"
          : "bg-transparent md:border md:border-white"
  }
  md:rounded-[40px] `;

  const hamburgerButtonStyle = `block md:hidden w-10 h-10 flex justify-center py-2 active:bg-white-shadow rounded-[50%]`;

  const navItemStyle = `hidden md:flex gap-8`;

  const socialLinkStyle = `hidden md:flex items-center md:flex-row md:gap-5`;

  const handleOnHamburgerClick = () => {
    onMenuClick();
  };

  const padding = 1.5 + (maxMargin - 1.5) * (1 - margin / maxMargin)

  return (
      <div className={`${navbarStyle}`} style={
        isMobile?{
          marginLeft: "0rem",
          marginRight: "0rem",
          paddingLeft: `1.5rem`,
          paddingRight: `1.5rem`,
          marginTop: `0rem`,
          borderRadius: "0px"
        }:{
          marginLeft: `${margin}rem`,
          marginRight: `${margin}rem`,
          paddingLeft: `${padding}rem`,
          paddingRight: `${padding}rem`,
          marginTop: `${topMargin}rem`,
          borderRadius: `${rounded}px`,
        }
      }>
        <div className={hamburgerButtonStyle} onClick={handleOnHamburgerClick}>
          <GiHamburgerMenu size={20} color="var(--white)" />
        </div>
        <Link href="/" className="transition-transform duration-300 hover:scale-101 p-1">
          <span className="font-thin uppercase tracking-[0.25em] text-xs text-base-100">Mohamed Gara</span>
        </Link>
        <ul className={navItemStyle}>
          <NavItems />
        </ul>
        <Link href="/book" className={cn(buttonVariants(),"block md:hidden w-fit flex flex-row")}>
          <Calendar />
          Let's Talk
        </Link>
        <div className={socialLinkStyle}>
          <SocialLinks />
          <Link href="/book" className={cn(buttonVariants())}>
            <Calendar />
            Let's Talk
          </Link>
        </div>
      </div>
  );
};

const SideBar = ({
                   isOpen,
                   onCrossClick,
                   onItemClick,
                 }: {
  isOpen: boolean;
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
          className={` fixed bg-neutral flex flex-col justify-between top-0 left-0 h-[100%] w-[80%] p-10 transition-all duration-500 ease-in-out  ${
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
        <div className="flex flex-raw gap-10 justify-center items-centers">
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
