"use client";
import {Button} from "../ui/Button";
import {Input} from "../ui/Input";
import {ReactElement} from "react";
import {useTranslations} from "next-intl";
import {Textarea} from "@/components/ui/Textarea";

const ContactForm = (): ReactElement => {
    const translation = useTranslations("contact_form");
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        try {
            await fetch("/__forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
            });
            // Show success message or redirect
        } catch (error) {
            console.error("Form submission error:", error);
        }
    };
    return (
        <form
            name="contact"
            onSubmit={handleSubmit}
            className="grid grid-cols-12 md:grid-rows-4 gap-4 md:gap-6"
        >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" value="" />
            <Input type="text" name="name" placeholder={translation("name")} className="w-full col-span-12 md:col-span-3 md:row-span-1 $$input $$input-ghost" />
            <Input type="text" name="lastName" placeholder={translation("lastName")} className="w-full col-span-12 md:col-span-3 md:row-span-1" />
            <Textarea name="message" placeholder={translation("message")} className="h-[100px] md:h-full w-full col-span-12 md:col-span-6 md:row-span-3 order-5 md:order-0"></Textarea>
            <Input name="email" type="email" placeholder={translation("email")} className="w-full col-span-12 md:col-span-6 md:row-span-1" />
            <Input name="phone" type="tel" placeholder={translation("phone")} className="w-full col-span-12 md:col-span-6 md:row-span-1" />
            <Button type="submit" className="col-span-12 md:col-span-2 md:col-start-11 order-6 md:order-0" >{translation("callToAction")}</Button>
        </form>
    );
};

export default ContactForm;
