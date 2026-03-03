import PackGridList from "@/components/features/services/PackGridList";
import ServiceGridList from "@/components/features/services/ServiceGridList";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedDarkBlockSection from "@/components/Sections/CurvedDarkBlockSection";
import HeroSection from "@/components/Sections/HeroSection";
import { useTranslations } from "next-intl";
import {ReactElement} from "react";

const OurServiceSection = ({
  header,
  description,
}: {
  header: string;
  description: string;
}): ReactElement => {
  return (
    <CurvedSection className="center-elements section-padding">
      <h2>{header}</h2>
      <div>
        <p>{description}</p>
      </div>
    </CurvedSection>
  );
};

const ServicesSection = ({ title }: { title: string }): ReactElement => {
  return (
    <section className="section-grid section-padding">
      <h2 className="col-span-4 md:col-span-12">{title}</h2>
      <ServiceGridList className="col-span-4 md:col-span-12" />
    </section>
  );
};

const BusinessPackSection = ({ title }: { title: string }): ReactElement => {
  return <CurvedDarkBlockSection>
    <h2 className="text-center md:text-left mb-8">{title}</h2>
    <PackGridList />
  </CurvedDarkBlockSection>;
};

const Services = () => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeroSection
        page={translation("page")}
        header={translation("header")}
        description={translation("description")}
      />
      <OurServiceSection
        header={translation("section1.title")}
        description={translation("section1.description")}
      />
      <ServicesSection title={translation("section2.title")} />
      <BusinessPackSection title={translation("section3.title")}/>
    </main>
  );
};

export default Services;
