import {ReactElement, ReactNode} from "react";

const PageHero = (
    {
      page,
      header,
      description,
      children,
}: {
  page: string;
  header: string;
  description: string;
  children?: ReactNode;
}): ReactElement => {
  return (
      <section className="section-grid pt-25 md:pt-45 section-padding black-background text-white">
        <div className="column-span-all center-elements ">
          <div className="border border-[var(--red)] py-1 px-4 rounded-[100px] text-[var(--red)] font-normal text-[0.7rem] w-fit h-fit">
            {page}
          </div>
          <h1>{header}</h1>
          <p className="font-[100] opacity-[100]">
            {description}
          </p>
          {children}
        </div>
      </section>
  );
};

export default PageHero;
