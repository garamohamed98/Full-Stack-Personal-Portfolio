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
      <section className="relative pt-30 md:pt-45 md:px-(--page-margin-x) px-3 pb-35 md:p-25">
          <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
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
