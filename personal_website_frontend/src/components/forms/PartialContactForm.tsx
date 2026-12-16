"use client";
import {Input} from "../ui/Input";

import {ReactElement} from "react";
import {useTranslations} from "next-intl";
import {Button} from "@/components/ui/Button";
import {Textarea} from "@/components/ui/Textarea";

const PartialContactForm = (): ReactElement => {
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
            // Show success message
        } catch (error) {
            console.error("Form submission error:", error);
        }
    };
    return (
        <div data-theme="dark">
            <form
                name="partial-contact"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4">
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" value="" />
                <Input name="email" type="email" placeholder={translation("email")} className="w-full" />
                <Textarea name="message" placeholder={translation("message")} className="w-full"></Textarea>
                <Button type="submit" size="xl">{translation("callToAction")}</Button>
            </form>
        </div>
    );
};

export default PartialContactForm;
