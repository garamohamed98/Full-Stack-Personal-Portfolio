import Image from "next/image";
import HeroSection from "@/components/Sections/HeroSection";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import Button from "@/components/ui/Button";
import {ReactElement} from "react";
import {useTranslations} from "next-intl";
import Link from "next/link";
import CurvedSection from "@/components/Sections/CurvedSection";
import Icon from "@/components/ui/Icon";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import Card from "@/components/ui/Card";
import LinkButton from "@/components/ui/LinkButton";

export default function Home() {
  const translation = useTranslations("home");
  return (
    <main>
        <HeaderSection translation={translation} />
        <AboutPreviewSection translation={translation} />
        <ServicesSection translation={translation} />
    </main>
  );
}

const HeaderSection = (
    {
      translation,
    }:{
      translation:ReturnType<typeof useTranslations>;
    }
):ReactElement=>{
  const techs = [
      {"title":"Spring Boot","icon":"spring"},
      {"title": "Next.js","icon":"nextdotjs"},
      {"title": "Django","icon":"django"},
      {"title": "Tailwind CSS","icon":"tailwindcss"},
      {"title": "Postgresql","icon":"postgresql"},
      {"title": "Docker","icon":"docker"},
  ]
  return (
      <HeroSection className="grid grid-cols-4 md:grid-cols-12 gap-10 md:gap-3" >
        <div className="col-span-4 md:col-span-8 flex flex-col justify-center gap-5 text-center md:text-left" >
          <h1 className="text-[3.5rem] font-[600]">
            <span>
              {translation("header.part1") + " "}
            </span>
            <span className="text-primary">
              {translation("header.part2")}
            </span>
          </h1>
          <div className="col-span-4 md:col-span-4 h-120 relative block md:hidden">
            <Image src="/software-architecture-image.svg" alt="software-architecture-image" fill className="object-contain"  />
          </div>
          <p>
            {translation("description")}
          </p>
          <div className="flex flex-row justify-center md:justify-start gap-5">
            <Link href={"/services"}>
              <Button className="btn-outline w-35">
                {translation("call-to-action1")}
              </Button>
            </Link>
            <Link href={"/projects"}>
              <Button className="w-35">
                {translation("call-to-action2")}
              </Button>
            </Link>
          </div>
        </div>
        <div className="col-span-4 md:col-span-4 h-120 relative hidden md:block">
          <Image src="/software-architecture-image.svg" alt="software-architecture-image" fill className="object-contain"  />
        </div>
        <div
            className="flex flex-wrap md:flex-row gap-x-10 gap-y-5 justify-center col-span-4 md:col-span-12 "

        >
          {techs.map((tech,index)=>{
            return(
                <div className="flex flex-col items-center gap-5 group" key={index}>
                    <Icon query={tech.icon} prefix="simple-icons" width={40} className="transition-transform duration-300 group-hover:scale-125" />
                    <p className="m-0! p-0! opacity-100 md:opacity-0 transiton-opacity duration-300 group-hover:opacity-100">{tech.title}</p>
                </div>

            )
          })}
        </div>
      </HeroSection>
  )
}

const AboutPreviewSection = (
    {
      translation,
    }:{
      translation:ReturnType<typeof useTranslations>;
    }
)=>{

  return(
      <CurvedSection className="section-padding text-center flex flex-col gap-5">
          <FadeInUpH2 className="text-[2.5rem] capitalize " >
              <span>
                  {translation("section1.title.part1") + " "}
              </span>
              <span className={"text-primary"}>
                  {translation("section1.title.part2")}
              </span>
          </FadeInUpH2>
          <FadeInUpDiv className="grid grid-cols-4 md:grid-cols-12 gap-5">
              <p className="col-span-4 md:col-span-12">
                  {translation("section1.about")}
              </p>
              <Card className="col-span-4 " bodyClassName="flex flex-col gap-5 items-center">
                  <div className="bg-primary/10 rounded-full p-4 text-primary">
                    <Icon query="star" prefix="lucide" width={25} />
                  </div>
                  <h3 className="card-title m-0! text-[1.5rem] font-[600] capitalize">{translation("section1.card1")}</h3>
              </Card>
              <Card className="col-span-4 " bodyClassName="flex flex-col gap-5 items-center">
                  <div className="bg-primary/10 rounded-full p-4 text-primary">
                      <Icon query="check" prefix="lucide" width={25} />
                  </div>
                  <h3 className="card-title m-0! text-[1.5rem] font-[600] capitalize">{translation("section1.card2")}</h3>
              </Card>
              <Card className="col-span-4 " bodyClassName="flex flex-col gap-5 items-center">
                  <div className="bg-primary/10 rounded-full p-4 text-primary">
                      <Icon query="laptop" prefix="lucide" width={25} />
                  </div>
                  <h3 className="card-title m-0! text-[1.5rem] font-[600] capitalize">{translation("section1.card3")}</h3>
              </Card>
          </FadeInUpDiv>
          <FadeInUpDiv className="flex flex-row justify-end pt-5">
              <LinkButton href={"/about"} >
                  {translation("section1.call-to-action")}
              </LinkButton>
          </FadeInUpDiv>

      </CurvedSection>
  )
}


const ServicesSection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    return(
        <section className="section-padding bg-base-200">
            <FadeInUpH2 className="text-[2.5rem] capitalize text-center" >
              <span>
                  {translation("section2.title.part1") + " "}
              </span>
                <span className={"text-primary"}>
                  {translation("section2.title.part2")}
              </span>
            </FadeInUpH2>
        </section>
    )
}
