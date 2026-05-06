import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";
import {ReactElement, ReactNode} from "react";

const LinkButton = ({
  children,
  href,
}: {
  href: string;
  children: ReactNode;
}): ReactElement => {
  return (
    <Link href={href} className={"" +
        "border border-primary rounded-full " +
        "text-primary text-[0.8rem] " +
        "py-1 px-4 flex flex-row items-center gap-4 w-fit h-fit " +
        "transition-all duration-300 ease-in-out " +
        "hover:scale-110 hover:bg-primary hover:text-white"}>
      {children}
      <IoIosArrowForward />
    </Link>
  );
};

export default LinkButton;
