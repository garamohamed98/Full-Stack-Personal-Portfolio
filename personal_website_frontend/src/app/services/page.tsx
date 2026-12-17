import CurvedSection from "@/components/Sections/CurvedSection";
import { useTranslations } from "next-intl";
import React, { ReactElement} from "react";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import FadeInUpH2 from "@/components/ui/FadeInUpH2";
import {Badge} from "@/components/ui/Badge";
import Link from "next/link";
import {getServices} from "@/data/services";
import {Card, CardContent} from "@/components/ui/Card";
import StarsBackground from "@/components/ui/StarsBackground";
import {Button, buttonVariants} from "@/components/ui/Button";
import VerticalProjectsCarousel from "@/features/content/components/VerticalProjectsCarousel";
import {Service} from "@/types/service";
import Icon from "@/components/ui/Icon";
import {cn} from "cn";
import {Calendar, Gift, Repeat} from "lucide-react";
import {Separator} from "@/components/ui/separator";



const Services = (

) => {
  const translation = useTranslations("services");
  return (
    <main>
      <HeaderSection translation={translation} />
      <ServicesSection translation={translation} locale={"en"}/>
        <MethodWeUseSection />
        <AboutProjectCTASection translation={translation} />

    </main>
  );
};

export default Services;


const HeaderSection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
)=>{
    return(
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
                    <VerticalProjectsCarousel />
                </div>
                <p className="md:text-lg text-muted-foreground leading-6 md:leading-8">
                    {translation("description")}
                </p>
                <div className="flex flex-col md:flex-row  justify-center md:justify-start gap-5">
                    <Link href={"/projects"} className={cn(buttonVariants({variant: "outline-dark",size: "xl"}))}>
                        {translation("call-to-action1")}
                    </Link>
                    <Link href="/book" className={cn(buttonVariants({size:"xl"}))}>
                        <Calendar />
                        Book A Free Consultation
                    </Link>
                </div>
            </div>
            <div className="md:flex flex-col hidden">
                <VerticalProjectsCarousel />
            </div>
        </section>
    )
};


const ServicesSection = (
    {
        translation,
        locale,
    }:
    {
        translation: ReturnType<typeof useTranslations>;
        locale:string;
    }
) : ReactElement =>{

    const services1 = getServices(locale);

    const services: Service[] = [
        {
            slug: "website",
            icon: "globe",
            title: "A website that represents your business",
            pricing:"500–1,500",
            unit:"DT",
            goal: "Look professional and turn visitors into clients.",
            features: [
                "Responsive on mobile and desktop",
                "Your message delivered with clear design and subtle animations",
                "Easy to update yourself, no developer needed",
                "Calls to action that turn visitors into clients",
                "Fast loading and search-friendly",
            ],
            gains: [
                "Turn more of your existing visitors into paying clients",
                "Look credible next to bigger competitors, so you can charge fair prices",
                "Save the cost of hiring someone for every small edit",
            ],
        },
        {
            slug: "booking-and-payments",
            icon: "calendar-check",
            title: "Online booking and payments",
            pricing:"1,000–3,500",
            unit:"DT",
            goal: "Let customers book and pay by themselves, at any hour.",
            features: [
                "Live calendar and availability",
                "Online payments or deposits at booking",
                "Automatic confirmations, reminders and receipts",
                "Admin dashboard to manage everything",
            ],
            gains: [
                "Capture bookings at night and on weekends, when you’re closed",
                "Get paid upfront, with fewer no-shows and empty slots",
                "Get hours back every week instead of answering messages and chasing invoices",
            ],
        },
        {
            slug: "ai-integration",
            icon: "bot",
            title: "AI integration",
            pricing:"Custom quote",
            goal: "Use AI to answer, recommend and save time.",
            features: [
                "Chatbot that answers customer questions 24/7",
                "Product and content recommendations",
                "Automatic replies, summaries and reports",
                "Connected to your own data and tools",
            ],
            gains: [
                "Serve more customers without hiring more staff",
                "Suggest the right product at the right time, which can raise the value of each sale",
                "Save hours of repeated support work",
            ],
        },
        {
            slug: "workflow-automation",
            icon: "workflow",
            title: "Workflow automation",
            pricing:"Custom quote",
            goal: "Let your tools do the repetitive work.",
            features: [
                "Connect your apps so data moves by itself",
                "Automatic emails, reminders and follow-ups",
                "Reports generated without spreadsheets",
                "Alerts when something needs attention",
            ],
            gains: [
                "Cut hours of manual copy-paste every week",
                "Avoid costly human mistakes",
                "Follow up with every lead on time, so fewer are lost",
            ],
        },
        {
            slug: "custom-software",
            icon: "layers",
            title: "Custom software",
            pricing:"2,500–30,000+",
            unit:"DT",
            goal: "A tool built around the way your business works.",
            features: [
                "Secure logins, roles and permissions for your team or clients",
                "Dashboards and reports in real time",
                "Scalable architecture ready for growth",
                "A first version fast, then improved with your feedback",
            ],
            gains: [
                "See your real numbers and decide faster",
                "Stop paying for software features you don’t use",
                "Test your idea with real users before spending big, and grow without a rewrite",
            ],
            examples: ["ERP and management systems", "SaaS products", "Client portals", "Online stores"],
        },
        {
            slug: "maintenance-support",
            icon: "shield-check",
            title: "Maintenance & Support",
            pricing: "80–300",
            unit: "DT / month",
            goal: "Keep your website or application secure, updated and running smoothly with ongoing technical support.",
            features: [
                "Essential: Regular backups, security checks and uptime monitoring.",
                "Professional: Everything in Essential, plus software updates, technical assistance and 1 hour of minor improvements per month.",
                "Advanced: Everything in Professional, plus application and database monitoring, priority support and 3 hours of minor improvements per month."
            ],
            gains: [
                "Keep your website secure and reduce the risk of unexpected downtime.",
                "Catch technical issues early before they affect your customers.",
                "Get ongoing technical support without hiring a full-time developer."
            ],
            note: "Every project includes a one-year warranty and free maintenance during the first year, within the agreed support scope."
        }
    ];

    return (
        <CurvedSection className="flex flex-col gap-8 section-padding items-center">
            <FadeInUpH2 className=" text-[3rem] font-[700] text-center md:text-left capitalize">
                <span >Digital Solutions </span>
                <span className="text-primary">for Your Business</span>
            </FadeInUpH2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {
                    services.map((service, index) => (
                        <FadeInUpDiv key={index} className="h-full col-span-1" >
                            <Card
                                key={index}
                                className="h-full"
                            >
                                <CardContent className="flex flex-col gap-4  ">
                                    <div className="flex flex-row ">
                                        <div className="bg-primary/10 rounded-full p-4 text-primary ">
                                            <Icon query={service.icon} prefix="lucide" width={25} />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="card-title m-0! text-lg fontbold capitalize">{service.title}</h3>
                                        <p className="text-primary">
                                            <span  className="text-3xl font-black uppercase w-full ">{service.pricing}</span>
                                            {
                                                service.unit && (
                                                    <span>{" " + service.unit}</span>
                                                )
                                            }
                                        </p>
                                        <p className=" text-muted-foreground  ">{service.goal}</p>
                                        <div className="flex flex-col gap-2 z-10 text-muted-foreground">
                                            {
                                                service.features.map((feature, index) => (
                                                    <p key={index} >
                                                        <span >▸ </span>
                                                        <span >
                                                        {feature}
                                                    </span>
                                                    </p>
                                                ))
                                            }
                                        </div>
                                        <div className="flex flex-col gap-2 p-4 bg-primary/10 rounded rounded-lg ">
                                            <span className="text-primary font-black">What you gain</span>
                                            {
                                                service.gains.map((gain, index) => (
                                                    <p key={index} className="font-medium">
                                                        <span>✔ </span>
                                                        <span>{gain}</span>
                                                    </p>
                                                ))
                                            }
                                        </div>
                                    </div>
                                    {
                                        service.examples && (
                                            <div className="flex flex-wrap gap-2 items-center">
                                                <span className="font-bold">Example: </span>
                                                {service.examples.map((example, index) => (
                                                    <Badge variant="secondary" key={index}>{example}</Badge>
                                                ))}
                                            </div>
                                        )
                                    }
                                    {
                                        service.note && (
                                            <div className="bg-primary rounded rounded-lg text-base-100 p-4 flex flex-row gap-4 items-center">
                                                <Gift size={60}/> <p>{service.note}</p>
                                            </div>
                                        )
                                    }
                                </CardContent>
                            </Card>
                        </FadeInUpDiv>
                    ))
                }
            </div>
        </CurvedSection>
    )
}

const MethodWeUseSection = ()=>{

    const steps = [
        {
            id:1,
            title: "First meeting",
            when: "Before anything starts",
            text: "A free 20-minute call to understand your business, your goal, your budget and your deadline. I tell you honestly if I’m the right fit.",
            you: "Explain the problem and what success looks like.",
            me: "Ask questions and suggest the simplest solution.",
            result: "A short project brief",
        },
        {
            id:2,
            title: "Product Backlog and quote",
            when: "Within a few days",
            text: "I split your requirements into small features written as user stories, like “As a customer, I can book and pay online.” Then we put them in order of value, so the most important come first.",
            you: "Set the priorities. You own the order of the list.",
            me: "Estimate each item and give you a fixed quote.",
            result: "Prioritised backlog, timeline and price",
        },
        {
            id:3,
            cards:[
                {
                    when: "Start of sprint",
                    title: "Sprint Planning",
                    text: "We choose the top items from the backlog and agree on one clear Sprint Goal and what “done” means."
                },
                {
                    when: "Every working day",
                    title: "Daily Scrum",
                    text: "I check my plan every day. You get a short written update, so you always know where the work stands."
                },
                {
                    when: "End of sprint",
                    title: "Sprint Review",
                    text: "A live demo on your private test link. You try it, give feedback, and we update the backlog."
                },
                {
                    when: "After the review",
                    title: "Sprint Retrospective",
                    text: "A short look at how we worked together and what to improve in the next sprint."
                },
            ]
        },
        {
            id:4,
        },
        {
            id:5,
            title: "Handover and support",
            when: "After launch",
            text: "I show you how to use and update everything, fix any problem related to my work for an agreed period, and stay available for new sprints or a monthly care plan.",
            result: "You’re never left alone with it",
        },
    ];

    const terms = [
        {
            term:"You = Product Owner",
            description:"You decide what to build and what comes first."
        },
        {
            term:"Me = Developer",
            description:"I design, build, test and deploy. I also keep the process on track."
        },
        {
            term:"Product Backlog",
            description:"The full list of features, ordered by importance."
        },
        {
            term:"Sprint",
            description:"A short cycle of 1 to 2 weeks that ends with working software."
        },
    ]


    return(
        <section className=" bg-base-200/20 section-padding grid grid-cols-4 md:grid-cols-12 gap-8">
            <FadeInUpDiv className="col-span-4 flex flex-col gap-4 md:sticky md:top-45 md:self-start">
                <h2 className="text-4xl md:text-6xl font-bold capitalize text-center md:text-left ">
                    From first meeting{" "}
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                        To launch, with no surprises
                    </span>
                </h2>
                <p className=" text-muted-foreground leading-6 md:leading-8 text-center md:text-left">
                    I use Scrum, the agile method used by professional software teams, adapted for small projects. You see working software every 1 to 2 weeks and can change direction without starting over.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {terms.map((term, index) => (
                        <Card key={index}>
                            <CardContent>
                                <span>{term.term}</span>
                                <p className="text-muted-foreground">{term.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </FadeInUpDiv>
            <div className="flex flex-col gap-8 col-span-4 md:col-span-8">
                {steps.map((step, index) => {

                    if(step.id == 3){
                        return (
                            <TimeLine key={index} stepNumber={step.id} stepWhen={"Repeats until your goals are met"} stepTitle={"The Sprint cycle"}>
                                <Card className="border border-dotted border-primary">
                                    <CardContent className="flex flex-col gap-4">
                                        <div className="flex flex-col md:flex-row justify-between">
                                            <h4 className="font-bold text-lg">One Sprint, 1 to 2 weeks</h4>
                                            <div className="flex flex-wrap md:flex-row gap-2">
                                                {(
                                                    ["Sprint 1","Sprint 2","Sprint 3","...Spring N"].map((tag,index)=>(
                                                        <Badge key={index} variant="secondary" >
                                                            {tag}
                                                        </Badge>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                        <p>
                                            <b>Every sprint ends with a working increment:</b> a real, tested part of your product, not a promise.
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {step.cards!.map((card, index)=>(
                                                <Card key={index} className="bg-base-200/50">
                                                    <CardContent className="flex flex-col gap-2">
                                                        <div>
                                                            <span className="text-sm font-bold text-primary">{card.when}</span>
                                                            <p className="text-lg font-bold">{card.title}</p>
                                                        </div>
                                                        <p className="text-muted-foreground">{card.text}</p>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                        <div className="flex flex-row items-center gap-2 text-primary">
                                            <Repeat />
                                            <p className="text-muted-foreground">Then the next sprint starts with the updated backlog.</p>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="bg-base-200/50">
                                    <CardContent>
                                        <p><b>Changing your mind is fine.</b> New ideas go into the backlog and can enter the next sprint. Inside a running sprint the goal stays fixed, so the team can finish what it started.</p>
                                    </CardContent>
                                </Card>
                            </TimeLine>
                        )
                    }

                    if(step.id == 4){
                        return (
                            <TimeLine
                                key={index}
                                stepNumber={step.id}
                                stepWhen={"When the product is ready, or after any sprint"}
                                stepTitle={"Release"}
                                stepText={"You always have two links. After every sprint you test the new work on a private test link, so nothing unfinished reaches your customers. When you approve, I publish that same version to your live website."}
                                stepResult={"Your product, live"}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full">
                                    <Card >
                                        <CardContent className="flex flex-col gap-2">
                                            <div>
                                                <span className="text-sm font-bold text-primary">Test link</span>
                                                <p className="text-lg font-bold">staging.yourbusiness.com</p>
                                            </div>
                                            <p className="text-muted-foreground">Private, with fake data. Safe to try after every sprint.</p>
                                        </CardContent>
                                    </Card>
                                    <Card  className="bg-primary-200/50 border border-primary">
                                        <CardContent className="flex flex-col gap-2">
                                            <div>
                                                <span className="text-sm font-bold text-primary">Live link</span>
                                                <p className="text-lg font-bold">yourbusiness.com</p>
                                            </div>
                                            <p className="text-muted-foreground">Your real customers. Updated only after you approve.</p>
                                        </CardContent>
                                    </Card>
                                    <p className="text-muted-foreground col-span-1 md:col-span-2">You can go live early with the most important features and add the rest in later sprints.</p>
                                    <Card className="w-full">
                                        <CardContent className="flex flex-col gap-2 ">
                                            <span className="text-primary uppercase font-bold">you</span>
                                            <p >Test on the test link and approve the release.</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="w-full">
                                        <CardContent className="flex flex-col gap-2 w-full">
                                            <span className="text-primary uppercase font-bold">me</span>
                                            <p >Publish to your live domain, check it works, and hand over your accounts and code.</p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TimeLine>
                        )
                    }

                    return (
                        (
                            <TimeLine key={index} stepNumber={step.id} stepWhen={step.when!} stepTitle={step.title!} stepText={step.text} stepResult={step.result}>
                                <div className="flex md:flex-row flex-col  gap-2">
                                    {
                                        step.you && step.me && (
                                            <>
                                                <Card className="w-full">
                                                    <CardContent className="flex flex-col gap-2 ">
                                                        <span className="text-primary uppercase font-bold">you</span>
                                                        <p >{step.you}</p>
                                                    </CardContent>
                                                </Card>
                                                <Card className="w-full">
                                                    <CardContent className="flex flex-col gap-2 w-full">
                                                        <span className="text-primary uppercase font-bold">me</span>
                                                        <p >{step.me}</p>
                                                    </CardContent>
                                                </Card>
                                            </>
                                        )
                                    }
                                </div>
                            </TimeLine>
                        )
                    )
                })}
            </div>
        </section>
    )
}

const TimeLine = (
    {
        stepNumber,
        stepWhen,
        stepTitle,
        stepText,
        stepResult,
        children,
        ...props
    }:{
        stepNumber: number;
        stepWhen: string;
        stepTitle: string;
        stepText?: string;
        stepResult?: string;
        children?: React.ReactNode;
    }
)=>{
    return(
        <FadeInUpDiv {...props} className="flex flex-col md:flex-row gap-2">
            <div className="flex flex-row md:flex-col items-center  gap-2  ">
                <div className="h-12 w-12 p-4 rounded rounded-full bg-primary flex flex-col items-center justify-center text-base-100">
                    <span >{stepNumber}</span>
                </div>
                <div className="w-full flex flex-row md:justify-center md:min-h-10 w-full md:h-full">
                    <Separator orientation="vertical" className="hidden md:block" />
                    <Separator  className="block md:hidden" />
                </div>
            </div>
            <div className="flex flex-col gap-2  w-full">
                <span className="text-muted-foreground text-sm">{stepWhen}</span>
                <div>
                    <h3 className="text-xl font-bold">{stepTitle}</h3>
                    {stepText && (
                        <p className="text-muted-foreground">{stepText}</p>
                    )}
                </div>
                {children}
                {stepResult && (
                    <Badge variant="secondary">
                        <span className="text-primary font-bold ">Result: </span>
                        <span className="text-foreground">{stepResult}</span>
                    </Badge>
                )}
            </div>
        </FadeInUpDiv>
    )
}


const AboutProjectCTASection = (
    {
        translation,
    }:{
        translation:ReturnType<typeof useTranslations>;
    }
)=>{
    return (
        <section className="section-grid section-padding">
            <FadeInUpDiv className="col-span-4 md:col-span-12 relative overflow-hidden center-elements p-8 md:p-30 rounded-[50px] text-white bg-black">
                <StarsBackground className="absolute inset-0 w-full h-full opacity-30" />
                <h2 className="text-4xl font-bold capitalize text-center z-10">Have something else in mind?</h2>
                <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8 z-10">
                    Book a free consultation to discuss your goals, review your requirements, and figure out the right approach. Don't see what you're looking for in the services above? We can discuss that too.
                </p>
                <div className="flex justify-center z-10">
                    <Link href="/book" className={cn(buttonVariants({size:"xl"}))}>
                        <Calendar />
                        Book A Free Consultation
                    </Link>
                </div>
            </FadeInUpDiv>
        </section>
    )
}

