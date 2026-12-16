import StarsBackground from "@/components/ui/StarsBackground";
import React from "react";
import CurvedSection from "@/components/Sections/CurvedSection";
import BookForm from "@/features/book/form/BookForm";
import CurvedWhiteBlockSection from "@/components/Sections/CurvedWhiteBlockSection";

const BookPage = ()=>{
    return (
        <main>
            <HeaderSection />
            <BookingSection />
        </main>
    )
}

export default BookPage;

const HeaderSection = ()=>{
    return(
        <section className="relative hero-padding flex flex-col  text-neutral-content items-center section-padding text-center " >
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
            <h1 className="text-4xl font-bold md:text-6xl tracking-tight ">
                Let's find a
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"> time to meet.</span>
            </h1>
            <p className=" md:text-lg text-muted-foreground leading-6 md:leading-8">
                Choose a date and time that suits your schedule. I'll be happy to meet with you, discuss the project details and go through the next steps together.
            </p>
        </section>
    )
}

const BookingSection = ()=>{
    return(
        <CurvedSection className="flex flex-col gap-8 section-padding items-center md:px-100">
            <CurvedWhiteBlockSection className="w-full " bodyClassName="md:px-50" animate={false}>
                <BookForm />
            </CurvedWhiteBlockSection>
        </CurvedSection>
    )
}
