import Image from "next/image";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import React, {ReactElement} from "react";
import {useTranslations} from "next-intl";
import Link from "next/link";
import CurvedSection from "@/components/Sections/CurvedSection";
import Icon from "@/components/ui/Icon";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {Card, CardContent} from "@/components/ui/Card";
import LinkButton from "@/components/ui/LinkButton";
import {getProjects} from "@/data/projects";
import StarsBackground from "@/components/ui/StarsBackground";
import {Button} from "@/components/ui/Button";
import FeatureCarousel from "@/components/ui/FeatureCarousel";
import Avatar from "@/components/ui/Avatar";
import {Badge} from "@/components/ui/Badge";
import {Separator} from "@/components/ui/separator";
import RequestCVForm from "@/features/contact/form/RequestCVForm";

export default function Home(
) {
  const translation = useTranslations("home");
  const locale = "en"
  return (
    <main>
        <HeaderSection translation={translation} />
        <AboutPreviewSection translation={translation} />
        <ExperienceSection />
        <ProjectsSection translation={translation} locale={locale} />
        <CallToActionSection translation={translation} />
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
      <section className="relative grid grid-cols-1 md:grid-cols-2  md:gap-8 gap-0 text-neutral-content hero-padding items-center section-padding text-center md:text-left" >
          <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
          <div className="flex flex-col gap-4">
              <h1 className="text-4xl font-bold md:text-6xl tracking-tight">
                  <span>
                    {translation("header.part1") + " "}
                  </span>
                  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    {translation("header.part2")}
                  </span>
              </h1>
              <div className="md:hidden flex flex-col ">
                  <FeatureCarousel />
              </div>
              <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8">
                  {translation("description")}
              </p>
              <i className="text-sm md:text-lg  font-light ">{translation("tag")}</i>
              <div className="flex flex-col md:flex-row justify-center md:justify-start gap-5">
                  <RequestCVForm className="w-full" />
                  <Link href={"/Projects"}>
                      <Button className="w-full md:w-35" size="xl">
                          {translation("call-to-action1")}
                      </Button>
                  </Link>
              </div>
              <TechMarquee />
          </div>
          <div className="md:flex flex-col hidden">
              <FeatureCarousel />
          </div>

      </section>
  )
}

export function TechMarquee() {
    const stack = [
        "Java",
        "Spring Boot",
        "Python",
        "Django",
        "TypeScript",
        "Next.js",
        "Angular",
        "PostgreSQL",
        "Docker",
    ];
    return (
        <div className="w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
                {[...stack, ...stack].map((tech, index) => (
                    <span
                        key={index}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-200 backdrop-blur-sm"
                    >
                        <span className="text-primary">
                            <Icon query={tech} prefix={"simple-icons"} width={15} />
                        </span>

                                {tech}
                    </span>
                ))}
            </div>
        </div>
    );
}

const AboutPreviewSection = (
    {
      translation,
    }:{
      translation:ReturnType<typeof useTranslations>;
    }
)=>{

    const cards = [
        {
            iconQuery: "star",
            title:translation("section1.card1.title"),
            description:translation("section1.card1.description")
        },
        {
            iconQuery: "graduation",
            title:translation("section1.card2.title"),
            description:translation("section1.card2.description")
        },
        {
            iconQuery: "check",
            title:translation("section1.card3.title"),
            description:translation("section1.card3.description")
        },
        {
            iconQuery: "messages-square",
            title:translation("section1.card4.title"),
            description:translation("section1.card4.description")
        }
    ]

  return(
      <CurvedSection className="section-padding text-center  grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <FadeInUpDiv>
              <h2 className="text-4xl md:text-6xl font-bold capitalize text-center md:text-left" >
              <span>
                  {translation("section1.title.part1") + " "}
              </span>
                  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  {translation("section1.title.part2")}
              </span>
              </h2>
              <p className=" text-muted-foreground leading-6 md:leading-8 text-center md:text-left">
                  {translation("section1.about")}
              </p>
          </FadeInUpDiv>
          <FadeInUpDiv className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cards.map((card, index) => (
                  <Card key={index} className="col-span-1 ">
                      <CardContent className="flex flex-col gap-5 items-center ">
                          <div className="bg-primary/10 rounded-full p-4 text-primary ">
                              <Icon query={card.iconQuery} prefix="lucide" width={25} />
                          </div>
                          <div className="flex flex-col items-center ">
                              <h3 className="card-title m-0! text-lg fontbold capitalize">{card.title}</h3>
                              <p className=" text-muted-foreground  ">{card.description}</p>
                          </div>
                      </CardContent>
                  </Card>
              ))}
          </FadeInUpDiv>

      </CurvedSection>
  )
}

const ExperienceSection = ()=>{
    const experiences = [
        {
            tag:"Freelance",
            workTitle:"Backend Engineer",
            companyName:"Vibeelo",
            location:"Spain",
            workMode:"Remote",
            dateFrom:new Date("2025-11-12"),
            dateTo:new Date("2026-9-11"),
            description:"Worked in a 6-person Agile team on the backend of a social platform with 200,000+ users. I built GraphQL endpoints, optimized Django queries, and delivered 4 features end to end, with tests that cut production bugs by 20%.",
            bulletPoints:[
                "Contributed to a social media platform focused on event sharing, working on core social features including friendship management, blocking system, and community modules.",
                "Analyzed user stories from the backlog and designed UML diagrams and user flows to validate requirements with stakeholders before development.",
                "Developed backend features using Django, implementing friendship logic (requests, acceptance, access control) and user blocking functionality.",
                "Built community management features including group creation, invitations, membership control, and access rules.",
                "Wrote unit and integration tests using Pytest to ensure reliability and maintainability of backend features.",
                "Participated in code reviews through pull requests, reviewing team contributions and improving code quality."
            ],
            skills: [
                {
                    value: "Django",
                    query: "django",
                },
                {
                    value: "Postgresql",
                    query: "postgresql",
                },
                {
                    value:"Firebase",
                    query: "firebase",
                },
                {
                    value:"Pytest",
                    query: "pytest",
                }
            ],
            companyLink:"https://vibeelo.com/"
        },
        {
            tag:"Internship",
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Full Stack Engineer",
            companyName:"Omnilink",
            location:"Tunisia",
            workMode:"on site",
            dateFrom:new Date("2025-02-12"),
            dateTo:new Date("2025-05-12"),
            description:"Led the full-stack build of an AI-powered queue analytics platform. I used computer vision (YOLO and OpenCV) to detect queues and feed live data into a Django backend, with a React dashboard on top.",
            bulletPoints:[
                "Built a dedicated AI queue tracking module as a continuation of an AI-powered store analytics platform.",
                "Participated in requirement analysis with stakeholders using UML diagrams, and Agile methods (sprint review, sprint retrospective) to align product expectations",
                "Developed a computer vision model using YOLO and OpenCV to detect queues and count people from camera",
                "Developed a database and a backend system using Django and Postgresql and implemented RestfulAPi, JWT authentification, and role based access control",
                "Developed the frontend using React.js, Material UI, and Chart.js, and implemented the backend API"
            ],
            skills: [
                {
                    value: "Figma",
                    query: "figma",
                },
                {
                    value: "YOLO",
                    query: "YOLO",
                },
                {
                    value: "OpenCV",
                    query: "opencv",
                },
                {
                    value: "Django",
                    query: "django",
                },
                {
                    value: "Postgresql",
                    query: "postgresql",
                },
                {
                    value: "React.js",
                    query: "react",
                },
                {
                    value: "MaterialUI",
                    query: "mui",
                },
                {
                    value: "Chart.js",
                    query: "chartdotjs",
                },
            ],
            companyLink:"https://omnilink.software/"
        },
        {
            tag:"Internship",
            companyImage:{
                src:"/logos/omnilink-logo.png",
                alt:"omnilink-logo.png",
                width: 52,
                height:45,
            },
            workTitle:"Frontend Engineer",
            companyName:"Omnilink",
            location:"Tunisia",
            workMode:"on site",
            dateFrom:new Date("2024-07-12"),
            dateTo:new Date("2024-09-12"),
            description:"Turned product requirements into Figma prototypes, then built a modular, responsive frontend that visualizes real-time customer and employee analytics.",
            bulletPoints:[
                "Designed UI screens in Figma based on product backlog for an AI-powered store analytics platform that displaying insights about customers and employees using camera and sensor data.",
                "Developed reusable components,and frontend prototype using, React.js, Material UI and Char.js",
            ],
            skills: [
                {
                    value: "Figma",
                    query: "figma",
                },
                {
                    value: "React.js",
                    query: "react",
                },
                {
                    value: "Material UI",
                    query: "mui",
                },
                {
                    value: "Chart.js",
                    query: "chartdotjs",
                },
            ],
            companyLink:"https://omnilink.software/"
        },
        {
            tag:"Freelance",
            companyImage:{
                src:"/images/experiences-logo/megatel.png",
                alt:"megatel-logo.png",
                width: 95,
                height:70,
            },
            workTitle:"Full Stack Engineer",
            companyName:"Megatel",
            location:"Bulgaria",
            workMode:"Remote",
            dateFrom:new Date("2024-01-01"),
            dateTo:new Date("2024-07-01"),
            description: "Joined an 8-person Agile team on a call center platform. I turned Figma designs into reusable Next.js components, built Spring Boot APIs, and fixed bugs across the system, which sped up delivery by 20%.",
            bulletPoints:[
                "Designed UI in Figma and defined database schemas for recruitment and quality evaluation modules. ",
                "Built Rest API using Spring Boot and wrote unit and integration using Junit tests for every code that i wrote",
                "Developed the frontend using Next.js and Tailwind CSS and integrated it with backend APIs",
                "Participating in code reviews by creating and reviewing pull requests and giving feedback on team code"
            ],
            skills:[
                {
                    value:"Spring Boot",
                    query:"springboot",
                },
                {
                    value:"Next.js",
                    query:"nextdotjs",
                },
                {
                    value:"Tailwind CSS",
                    query:"Tailwind CSS",
                },
                {
                    value:"Figma",
                    query:"figma",
                },
                {
                    value:"JUnit",
                    query:"JUnit",
                },
                {
                    value:"Git",
                    query:"Git",
                }
            ],
            companyLink:"https://mega-tel.de/en"
        },
    ]
    const formatDateExperience = (dateFrom: Date, dateTo:Date | undefined): string => {
        const dateFromFormated  = dateFrom.toLocaleString("en-US", { month: "short", year: "numeric" });
        const dateToFormated = dateTo?dateTo.toLocaleString("en-US", { month: "short", year: "numeric" }):"Present";
        const endDate = dateTo ?? new Date();

        const monthsBetween =
            (endDate.getFullYear() - dateFrom.getFullYear()) * 12 +
            (endDate.getMonth() - dateFrom.getMonth()) +
            1;
        return `${dateFromFormated} - ${dateToFormated} . ${monthsBetween} mos`;
    }


    return(
        <section className="section-padding bg-base-200/40 grid grid-cols-1 md:grid-cols-2 gap-8 texture-light">
            <FadeInUpDiv className="col-span-1 md:sticky md:top-45 md:self-start">
                <h2 className="text-4xl md:text-6xl font-bold capitalize text-center md:text-left">
                    Experience
                </h2>
                <p className=" text-muted-foreground leading-6 md:leading-8 text-center md:text-left">
                    Remote and on-site roles with international teams, plus freelance projects, shipping web features and AI integrations.
                </p>
            </FadeInUpDiv >
            <FadeInUpDiv className="col-span-1 flex flex-col gap-2">
                {experiences.map((experience,index)=>{
                    return(
                        <a href={experience.companyLink} target="_blank" key={index}>
                            <Card className=" transition-all duration-300 ease-in-out hover:scale-102 hover:shadow-sm">
                                <CardContent className="flex flex-col gap-3">
                                    <Badge variant="outline" className="flex md:hidden">{experience.tag}</Badge>
                                    <div className="flex flex-row items-start gap-4">
                                        {
                                            experience.companyImage ? (
                                                    <Avatar
                                                        avatarSize={50}
                                                        imageSrc={experience.companyImage.src}
                                                        imageAlt={experience.companyImage.alt}
                                                        imageWidth={experience.companyImage.width}
                                                        imageHeight={experience.companyImage.height}
                                                    />
                                                ):
                                                (<div className="bg-primary/10 rounded-full p-4 h-12 w-12 flex flex-col items-center justify-center">
                                                    <p className="!m-0 !p-0 text-[1.2rem] font-[600]">{experience.companyName.charAt(0)}</p>
                                                </div>)
                                        }
                                        <div className="flex flex-col items-left gap-0 p-0 m-0 w-full ">
                                            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                                                <div className="flex flex-row gap-2 items-center">
                                                    <h3 className="card-title m-0! text-[18 px] font-[600]">{experience.workTitle}</h3>
                                                    <Badge variant="outline" className="hidden md:flex">{experience.tag}</Badge>
                                                </div>
                                                <p className="m-0! leading-normal! text-muted-foreground">{formatDateExperience(experience.dateFrom,experience.dateTo)}</p>
                                            </div>
                                            <p >
                                                <span className="text-primary p-0 m-0 opacity-100 whitespace-nowrap">@{experience.companyName}</span>{' '}
                                                <i className="m-0! leading-normal! whitespace-nowrap">{`${experience.location} - ${experience.workMode}`}</i>
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground">
                                        {experience.description}
                                    </p>
                                    <Separator className="opacity-60"/>
                                    <div className="flex flex-wrap gap-2">
                                        {experience.skills.map((skill, index) => {
                                            return <Badge variant="secondary" key={index}><Icon query={skill.query} prefix={"simple-icons"} width={10}/><span>{skill.value}</span></Badge>
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                            </a>
                    )
                })}

            </FadeInUpDiv>
        </section>
    )
}


const ProjectsSection = (
    {
        translation,
        locale,
    }:{
        translation:ReturnType<typeof useTranslations>;
        locale:string;
    }
):ReactElement=>{
    const projects = getProjects(locale);
    const projectSummary = projects.slice(0, 3);
    return (
        <section className="section-padding flex flex-col gap-5">
            <FadeInUpH2 className="text-4xl md:text-6xl  font-bold capitalize text-center " >
                <span>
                    {translation("section3.title.part1") + " "}
                </span>
                <span className={"text-primary"}>
                    {translation("section3.title.part2")}
                </span>
            </FadeInUpH2>
            <FadeInUpDiv className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {
                    projectSummary.map((project, index)=>(
                        <Card
                            key={index}
                            className="col-span-1 transition-all duration-300 ease-in-out hover:scale-102 hover:shadow-sm"

                        >
                            {project.image_url && (
                                <Link href={`/projects/${project.slug}`} className="flex flex-col gap-2 cursor-pointer ">
                                    <div className="relative w-full aspect-video ">
                                        <Image src={project.image_url} alt="personal-portfolioimage" fill className="object-cover" />
                                    </div>
                                </Link>
                            )}
                            <CardContent className="flex flex-col h-full gap-2 ">
                                <Link href={`/projects/${project.slug}`} className="flex flex-col gap-2 cursor-pointer ">
                                    {project.tag && (
                                        <Badge variant="outline">{project.tag}</Badge>
                                    )}
                                    <h3 className="card-title m-0 text-xl font-[600]">{project.title}</h3>
                                    <p className="m-0 text-muted-foreground ">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 ">
                                        {
                                            project.techs.map((tech, index)=>{
                                                return(
                                                    <Badge key={index} variant="secondary">
                                                        <Icon query={tech.icon} prefix={tech.prefix} width={12} />
                                                        {tech.title}
                                                    </Badge>
                                                )
                                            })
                                        }
                                    </div>
                                </Link>

                                <div className="flex flex-col gap-2 justify-end  flex-1 h-full items-end " >
                                    <Separator  />
                                    <div className="flex flex-row gap-4 items-center">
                                        {
                                            project.github_url && (
                                                <a href={project.github_url} target="_blank" className="transition-transform duration-300 hover:scale-110 cursor-pointer flex flex-row items-center gap-2">
                                                    <Icon query="github" width={15} prefix={"simple-icons"} className=" transition-transform duration-300 group-hover:scale-125"/>
                                                    <span>Github link</span>
                                                </a>
                                            )
                                        }
                                        {
                                            project.live_url && (
                                                <a href={project.live_url} target="_blank" className="transition-transform duration-300 hover:scale-110 cursor-pointer flex flex-row items-center gap-2">
                                                    <Icon query="globe" width={15} prefix={"lucide"} className=" transition-transform duration-300 group-hover:scale-125 "/>
                                                    <span>Live link</span>
                                                </a>
                                            )
                                        }
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                    ))
                }
            </FadeInUpDiv>
            <FadeInUpDiv className="flex flex-row justify-end pt-5">
                <LinkButton href={"/projects"} >
                    {translation("section2.call-to-action")}
                </LinkButton>
            </FadeInUpDiv>
        </section>
    )
}

const CallToActionSection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
): ReactElement=>{
    return (
        <section className="section-grid bg-base-200 section-padding">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white">
                <StarsBackground className="absolute inset-0 w-full h-full" />
                <h2 className="text-4xl font-bold capitalize text-center z-10">{translation("section4.header")}</h2>
                <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8 z-10">
                    {translation("section4.description")}
                </p>
                <div className="flex justify-center z-10">
                    <LinkButton href="/contact">{translation("section4.call-to-action")}</LinkButton>
                </div>
            </FadeInUpDiv>
        </section>
    )
}
