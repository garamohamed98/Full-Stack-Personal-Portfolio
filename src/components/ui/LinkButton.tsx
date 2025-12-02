import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";

const LinkButton = ({
  children,
  href,
}: {
  href: string;
  children: React.ReactNode;
}): React.ReactElement => {
  return (
    <Link href={href} className={"border border-red rounded-full text-red-500 text-[0.8rem] py-1 px-4 flex flex-row items-center gap-4 w-fit h-fit "}>
      {children}
      <IoIosArrowForward />
    </Link>
  );
};

export default LinkButton;
