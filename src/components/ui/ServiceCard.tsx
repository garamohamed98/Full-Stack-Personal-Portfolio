import { IconType } from "react-icons";
import LinkButton from "@/components/ui/LinkButton";

const ServiceCard = ({
  title,
  description,
  Icon,
  href,
  children,
  className,
}: {
  title: string;
  description: string;
  href:string;
  Icon: IconType;
  children: React.ReactNode
  className?: string;
}): React.ReactElement => {
  return (
    <div className={`border border-black w-full max-w-[550px] p-5 bg-white-base rounded-[10px] flex flex-col gap-2 ${className}`}>
      <div className="flex flex-row items-center gap-3">
        <div className="border border-red p-2 w-fit h-fit rounded-full text-red">
          <Icon />
        </div>
        <h3 className="text-black">{title}</h3>
      </div>
      <p>{description}</p>
      <div className="flex justify-end w-full ">
        <LinkButton href={href}>{children}</LinkButton>
      </div>
    </div>
  );
};

export default ServiceCard;