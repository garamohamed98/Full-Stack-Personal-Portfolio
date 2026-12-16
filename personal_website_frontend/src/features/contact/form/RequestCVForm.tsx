"use client"

import {Input} from "@/components/ui/Input";
import {Button} from "@/components/ui/Button";
import React from "react";

const RequestCVForm = (
    {
        className,
    }:{
        className?: string;
    }
) => {

    const [isSubmitting, setSubmitting] = React.useState(false);
    const [isSent, setIsSent] = React.useState(false);
    const [isError, setIsError] = React.useState(false);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(isSubmitting)return;

        setSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const params = new URLSearchParams();

        formData.forEach((value, key) => {
            params.append(key, String(value));
        });

        try{
            const response = await fetch("/__forms.html",{
                method:"POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params.toString(),
            })

            if(!response.ok){
                setIsError(true);
                return;
            }
            setIsSent(true);

        } catch (error){
            setIsError(true);
            console.error("Form submission error:", error);
        } finally {
            setSubmitting(false);
        }
    }


    return (
        <form
            name="request-cv"
            method="POST"
            onSubmit={handleSubmit}
            className={`flex flex-col md:flex-row justify-center md:justify-start gap-5 ${className}`}
        >
            <input type="hidden" name="form-name" value="request-cv" />
            <div className="flex flex-col gap-2 h-full w-full">
                <Input type="email" name="email" placeholder="email@example.com" className="h-full " disabled={isSubmitting}/>
                {isSent && (
                    <span className="text-muted-foreground">Request Sent! I'll send you my CV within 24 hours.</span>
                )}
                {isError && (
                    <span className="text-red">Failed to send your request. Please try again!</span>
                )}
            </div>
            <Button type="submit" variant="outline-dark" className="w-full md:w-35" disabled={isSubmitting} size="xl">
                {isSubmitting?"Sending ...":"Request My CV"}
            </Button>
        </form>
    )
}

export default RequestCVForm