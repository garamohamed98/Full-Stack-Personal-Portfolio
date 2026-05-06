import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import {ReactElement} from "react";
import {useTranslations} from "next-intl";

const PartialContactForm = (): ReactElement => {
    const translation = useTranslations("contact_form");
    return (
        <div data-theme="dark">
            <form className="flex flex-col gap-4">
                <Input type="text" placeholder={translation("name")} className="w-full" />
                <Textarea placeholder={translation("message")} className="w-full"></Textarea>
                <Button type="submit">{translation("callToAction")}</Button>
            </form>
        </div>
    );
};

export default PartialContactForm;
