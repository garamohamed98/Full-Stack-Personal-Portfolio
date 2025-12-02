import { ServiceCarousel } from "@/components/features";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedCard from "@/components/ui/CurvedCard";
import CurvedImage from "@/components/ui/CurvedImage";
import LinkButton from "@/components/ui/LinkButton";
import { useTranslations } from "next-intl";
import Image from "next/image";

const About = () => {
  const translation = useTranslations("about");

  return (
    <main className="page-container bg-noise">
      <section className="grid px-4 md:px-[var(--page-margin-x)] grid-cols-4 md:grid-cols-12 gap-5 py-8">
        <div className="col-span-4 md:col-span-12 flex flex-col justify-center h-[300px] items-center gap-2 text-white">
          <div className="page-title w-fit h-fit text-center">
            {translation("page")}
          </div>
          <h1 className="text-center">{translation("header")}</h1>
          <span className="text-center font-[100] opacity-[100]">{translation("description")}</span>
        </div>
      </section>
      <CurvedSection>
        <div className="grid grid-cols-4 md:grid-cols-12 gap-6 items-center py-10 md:py-20 px-2 md:px-0 mb-[-2px] text-black">
          <div className="flex flex-col gap-4 text-center md:text-left  col-span-4 md:col-span-8 ">
            <h2>{translation("section1.header")}</h2>
            <div>
              <p>{translation("section1.description.p1")}</p>
              <p>{translation("section1.description.p2")}</p>
              <p>{translation("section1.description.p3")}</p>
            </div>
          </div>
          <div className="col-span-4 ">
            <CurvedImage
              width={3288}
              height={2466}
              src="/images/sousse-tunisie.jpg"
              alt="sousse tunisie image"
            />
          </div>
        </div>
      </CurvedSection>
      <section className="bg-white grid grid-cols-4 md:grid-cols-12 gap-6 py-10 md:py-20 px-2 md:px-[var(--page-margin-x)] mb-[-2px]">
        <h2 className="col-span-4 md:col-span-8 text-black text-center md:text-left ">
          {translation("section2.header")}
        </h2>
        <div className="col-span-4  flex justify-center md:justify-end py-3.5">
          <LinkButton href="/services">
            {translation("section2.action-button")}
          </LinkButton>
        </div>
        <div className="col-span-4 md:col-span-12 p-4 flex justify-center">
          <ServiceCarousel />
        </div>
      </section>
      <section className="bg-white grid grid-cols-4 md:grid-cols-12 gap-20 py-10 md:py-20 px-2 md:px-[var(--page-margin-x)] mb-[-2px]">
        <h2 className="col-span-4 md:col-span-12 text-black text-center md:text-left">
          {translation("section3.header")}
        </h2>
        <div className="col-span-4">
          <CurvedCard>
            <div className="flex flex-col gap-0">
              <p>{translation("section3.employer1.title")}</p>
              <p className="paragraph-title !text-black">
                {translation("section3.employer1.name")}
              </p>
              <div className="relative h-70 w-auto">
                <Image
                  src={"/images/employer1-image.png"}
                  alt="emplyer1 image"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </CurvedCard>
        </div>
        <div className="col-span-4 ">
          <CurvedCard>
            <div className="flex flex-col gap-0">
              <p>{translation("section3.employer2.title")}</p>
              <p className="paragraph-title !text-black">
                {translation("section3.employer2.name")}
              </p>
              <div className="relative h-70 w-auto">
                <Image
                  src={"/images/employer2-image.png"}
                  alt="emplyer2 image"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </CurvedCard>
        </div>
        <div className="col-span-4">
          <CurvedCard>
            <div className="flex flex-col gap-0">
              <p>{translation("section3.employer3.title")}</p>
              <p className="paragraph-title !text-black">
                {translation("section3.employer3.name")}
              </p>
              <div className="relative h-70 w-auto">
                <Image
                  src={"/images/employer2-image.png"}
                  alt="emplyer2 image"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </CurvedCard>
        </div>
      </section>
      <section className="white-section">
        <div className="col-span-4 md:col-span-12 bg-black bg-noise p-8 md:p-30 rounded-[50px] flex flex-col gap-4">
          <h2 className="text-white text-center">{translation("section4.header")}</h2>
          <p className="text-white text-center font-[100] opacity-100">{translation("description")}</p>
          <div className="flex justify-center">
            <LinkButton href="/contact">{translation("section4.action-button")}</LinkButton>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
