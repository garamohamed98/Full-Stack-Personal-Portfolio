"use client";
import React, {ReactElement} from "react";
import {useTranslations} from "next-intl";
import {Textarea} from "@/components/ui/Textarea";
import { Input } from "@/components/ui/Input";
import {Button} from "@/components/ui/Button";
import {contactSchema, ContactValues} from "@/features/contact/schema";
import {getFormErrors} from "@/lib/utils";
import {Field, FieldLabel} from "@/components/ui/field";

const ContactForm = (): ReactElement => {
    const translation = useTranslations("contact_form");
    const [formData, setFormData] = React.useState<ContactValues>(
        {
            fullName: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        }
    );
    const [errors, setErrors] = React.useState<
        Partial<Record<keyof ContactValues, string>>
    >({});
    const [isLoading, setIsLoading] = React.useState(false);
    const [isSubmitted, setIsSubmitted] = React.useState(false);
    const [submitError, setSubmitError] = React.useState<string | null>(null);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(isLoading) return;
        const result = contactSchema.safeParse(formData);

        if(!result.success){
            setErrors(getFormErrors<ContactValues>(result.error))
            return;
        }
        setErrors({});
        setIsLoading(true);
        setSubmitError(null);
        setIsSubmitted(false);

        const payload = new URLSearchParams({
            "form-name": "contact",
            "bot-field": "",
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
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
                    fullName: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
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
        <form
            name="contact"
            onSubmit={handleSubmit}
            className="flex flex-col  gap-4 md:gap-6"
        >
            <Field >
                <FieldLabel htmlFor="fullName">Full Name:<span className="text-destructive">*</span> </FieldLabel>
                {errors.fullName && (
                    <p className="text-sm text-destructive">{errors.fullName}</p>
                )}
                <Input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder={"Enter your full name"}
                    className="w-full"
                    value={formData.fullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setFormData((oldForm)=>({
                            ...oldForm,
                            fullName: e.target.value,
                        }))
                    }}
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="email">
                    Email:<span className="text-destructive">*</span>
                </FieldLabel>
                {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                )}
                <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full"
                    value={formData.email}
                    onChange={(e) =>
                        setFormData((old) => ({
                            ...old,
                            email: e.target.value,
                        }))
                    }
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="phone">
                    Phone <span className="text-muted-foreground">(Optional)</span>
                </FieldLabel>
                {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                )}
                <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full"
                    value={formData.phone}
                    onChange={(e) =>
                        setFormData((old) => ({
                            ...old,
                            phone: e.target.value,
                        }))
                    }
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="subject">
                    Subject:<span className="text-destructive">*</span>
                </FieldLabel>
                {errors.subject && (
                    <p className="text-sm text-destructive">{errors.subject}</p>
                )}
                <Input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Enter the subject"
                    className="w-full"
                    value={formData.subject}
                    onChange={(e) =>
                        setFormData((old) => ({
                            ...old,
                            subject: e.target.value,
                        }))
                    }
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="message">
                    Message:<span className="text-destructive">*</span>
                </FieldLabel>
                {errors.message && (
                    <p className="text-sm text-destructive">{errors.message}</p>
                )}
                <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or inquiry..."
                    className="h-[100px] md:h-full w-full col-span-1 md:col-span-2"
                    value={formData.message}
                    onChange={(e) =>
                        setFormData((old) => ({
                            ...old,
                            message: e.target.value,
                        }))
                    }
                />
            </Field>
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
            <Button type="submit" className="col-span-1 md:col-span-2 " size="xl" disabled={isLoading}>{isLoading?"Sending...":translation("callToAction")}</Button>
        </form>
    );
};

export default ContactForm;
