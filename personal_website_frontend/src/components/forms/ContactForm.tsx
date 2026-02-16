import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import {ReactElement} from "react";

const PartialContactForm = (): ReactElement => {
    return (
        <form className="grid grid-cols-12 md:grid-rows-4 gap-4 md:gap-6">
            <Input type="text" placeholder="Votre nom" className="w-full col-span-12 md:col-span-3 md:row-span-1 $$input $$input-ghost" />
            <Input type="text" placeholder="Votre prénom" className="w-full col-span-12 md:col-span-3 md:row-span-1" />
            <Textarea placeholder="Votre message" className="h-[100px] md:h-full w-full col-span-12 md:col-span-6 md:row-span-3 order-5 md:order-0"></Textarea>
            <Input type="text" placeholder="Votre email" className="w-full col-span-12 md:col-span-6 md:row-span-1" />
            <Input type="text" placeholder="Votre téléphone" className="w-full col-span-12 md:col-span-6 md:row-span-1" />
            <Button type="submit" className="col-span-12 md:col-span-2 md:col-start-11 order-6 md:order-0" >Envoyer</Button>
        </form>
    );
};

export default PartialContactForm;
