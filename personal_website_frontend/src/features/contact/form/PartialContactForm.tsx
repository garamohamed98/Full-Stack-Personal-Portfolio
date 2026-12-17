"use client";

import React, {ReactElement, useState} from "react";
import {useTranslations} from "next-intl";
import {Button} from "@/components/ui/Button";
import {Textarea} from "@/components/ui/Textarea";
import { Input } from "@/components/ui/Input";
import {partialContactSchema, PartialContactValues} from "@/features/contact/schema";
import {getFormErrors} from "@/lib/utils";

const PartialContactForm = (): ReactElement => {
    const translation = useTranslations("contact_form");
    const [formData, setFormData] = useState<PartialContactValues>(
        {
            email:"",
            message:"",
        }
    )
    const [errors, setErrors] = React.useState<
        Partial<Record<keyof PartialContactValues, string>>
    >({});
    const [isLoading, setIsLoading] = React.useState(false);
    const [isSubmitted, setIsSubmitted] = React.useState(false);
    const [submitError, setSubmitError] = React.useState<string | null>(null);


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(isLoading) return;
        const result = partialContactSchema.safeParse(formData);

        if (!result.success) {
            setErrors(getFormErrors<PartialContactValues>(result.error));
            return;
        }
        setErrors({});
        setIsLoading(true);
        setSubmitError(null);
        setIsSubmitted(false);

        const payload = new URLSearchParams({
            "form-name": "partial-contact",
            "bot-field": "",
            email: formData.email,
            message: formData.message,
        }).toString();

        try {
            const response = await fetch("/__forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: payload,
            });
            if (!response.ok) {
                setSubmitError("Something went wrong. Please try again.");
                return;
            }
            setFormData(
                {
                    email:"",
                    message:"",
                }
            )
        } catch (error) {
            setSubmitError("Something went wrong. Please try again.");
            console.error("Form submission error:", error);
        }finally {
            setIsLoading(false);
            setIsSubmitted(true);

        }
    };
    return (
        <div data-theme="dark">
            <form
                name="partial-contact"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4">
                {errors.email && (
                    <p className="text-sm text-destructive">
                        {errors.email}
                    </p>
                )}
                <Input
                    name="email"
                    type="email"
                    placeholder={translation("email")}
                    className="w-full"
                    value={formData.email}
                    onChange={(e) => {
                        setFormData((oldForm)=>({
                        ...oldForm,
                                email: e.target.value,
                        }))
                    }}
                />
                {errors.message && (
                    <p className="text-sm text-destructive">
                        {errors.message}
                    </p>
                )}
                <Textarea
                    name="message"
                    placeholder={translation("message")}
                    className="w-full"
                    value={formData.message}
                    onChange={(e) => {
                        setFormData((oldForm)=>({
                            ...oldForm,
                            message: e.target.value,
                        }))
                    }}
                ></Textarea>
                {isSubmitted && submitError != null && (
                    <p className="text-sm text-destructive">
                        {submitError}
                    </p>
                )}
                {isSubmitted && submitError == null && (
                    <p className="text-sm ">
                        Your message has been sent successfully! Thank you for reaching out.
                    </p>
                )}
                <Button type="submit" size="xl" disabled={isLoading}>{isLoading?"Sending...":translation("callToAction")}</Button>
            </form>
        </div>
    );
};

export default PartialContactForm;
