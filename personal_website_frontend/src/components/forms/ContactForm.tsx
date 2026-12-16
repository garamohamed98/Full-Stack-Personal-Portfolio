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
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" value="" />
            <Input type="text" name="name" placeholder={translation("name")} className="w-full  $$input $$input-ghost" />
            <Input type="text" name="lastName" placeholder={translation("lastName")} className="w-full  md:row-span-1" />
            <Input name="email" type="email" placeholder={translation("email")} className="w-full " />
            <Input name="phone" type="tel" placeholder={translation("phone")} className="w-full " />
            <Textarea name="message" placeholder={translation("message")} className="h-[100px] md:h-full w-full col-span-1 md:col-span-2"></Textarea>
            <Button type="submit" className="col-span-1 md:col-span-2 " size="xl">{translation("callToAction")}</Button>
        </form>
    );
};

export default ContactForm;
