import PackGridList from "@/components/features/services/PackGridList";
import ServiceGridList from "@/components/features/services/ServiceGridList";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedDarkBlockSection from "@/components/Sections/CurvedDarkBlockSection";
import PageHero from "@/components/ui/PageHero";
import { useTranslations } from "next-intl";

const OurService = ({
  header,
  description,
}: {
  header: string;
  description: string;
}): React.ReactElement => {
  return (
    <CurvedSection className="center-elements section-padding">
      <h2>{header}</h2>
      <div>
        <p>{description}</p>
      </div>
    </CurvedSection>
  );
};

const Services = ({ title }: { title: string }): React.ReactElement => {
  return (
    <section className="section-grid section-padding">
      <h2 className="col-span-4 md:col-span-12">{title}</h2>
      <ServiceGridList className="col-span-4 md:col-span-12" />
    </section>
  );
};

const BussinessPack = ({ title }: { title: string }): React.ReactElement => {
  return <CurvedDarkBlockSection>
    <h2 className="text-center md:text-left mb-8">{title}</h2>
    <PackGridList />
  </CurvedDarkBlockSection>;
};

const services = () => {
  const translation = useTranslations("services");
  return (
    <main>
      <PageHero
        page={translation("page")}
        header={translation("header")}
        description={translation("description")}
      />
      <OurService
        header={translation("section1.title")}
        description={translation("section1.description")}
      />
      <Services title={translation("section2.title")} />
      <BussinessPack title={translation("section3.title")}/>
    </main>
  );
};

export default services;
