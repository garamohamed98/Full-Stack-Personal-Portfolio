import {ReactElement, ReactNode} from "react";
import StarsBackground from "@/components/ui/StarsBackground";

const HeroSection = (
    {
      page,
      header,
      description,
      children,
}: {
  page?: string;
  header?: string;
  description?: string;
  children?: ReactNode;
}): ReactElement => {
  return (
      <section className="relative overflow-hidden center-elements pt-25 md:pt-45 section-padding  ">
          <StarsBackground className="absolute inset-0 -z-2 w-full h-full" />
          {page && (
              <div className="border border-[var(--red)] py-1 px-4 rounded-[100px] text-[var(--red)] font-normal text-[0.7rem] w-fit h-fit">
                  {page}
              </div>
          )}
          {header &&(
              <h1>{header}</h1>
          )}
          {description && (
              <p className="font-[100] opacity-[100]">
                  {description}
              </p>
          )}
          {children}
      </section>
  );
};

export default HeroSection;
