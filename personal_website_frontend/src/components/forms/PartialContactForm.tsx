import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import {ReactElement} from "react";
import {useTranslations} from "next-intl";

const PartialContactForm = (): ReactElement => {
    const translation = useTranslations("contact_form");
    return (
        <div data-theme="dark">
            <form
                name="partial-contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                className="flex flex-col gap-4">
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" value="" />
                <Input name="email" type="email" placeholder={translation("email")} className="w-full" />
                <Textarea name="message" placeholder={translation("message")} className="w-full"></Textarea>
                <Button type="submit">{translation("callToAction")}</Button>
            </form>
        </div>
    );
};

export default PartialContactForm;
