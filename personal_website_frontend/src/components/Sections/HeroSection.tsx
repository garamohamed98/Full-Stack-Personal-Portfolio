import {ReactElement, ReactNode} from "react";
import StarsBackground from "@/components/ui/StarsBackground";

const HeroSection = (
    {
        page,
        header,
        description,
        className,
        children,
}: {
  page?: string;
  header?: string;
  description?: string;
  className?: string;
  children?: ReactNode;
}): ReactElement => {
  return (
      <section className={`relative pt-30 md:pt-45 md:px-(--page-margin-x) px-3 pb-35 md:p-25 text-neutral-content ${className}`}>
          <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
          {page && (
              <div className="w-full flex flex-col items-center">
                  <div className="border border-primary py-1 px-4 rounded-[100px] text-primary font-normal text-[0.7rem] w-fit h-fit">
                      {page}
                  </div>
              </div>
          )}
          {header &&(
              <h1 className="text-primary text-center animate-fadeUp">
                  <span className="text-base-100">{header.split(' ').slice(0,header.split(' ').length /2).join(" ") + " "}</span>
                  <span >{header.split(' ').slice(header.split(' ').length /2).join(" ")}</span>
              </h1>
          )}
          {description && (
              <p className="opacity-100 text-center animate-fadeUp">
                  {description}
              </p>
          )}
          {children}
      </section>
  );
};

export default HeroSection;
