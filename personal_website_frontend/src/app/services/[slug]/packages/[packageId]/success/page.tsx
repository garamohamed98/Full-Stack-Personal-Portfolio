import {ReactElement} from "react";
import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";

const FormSuccess = ():ReactElement=>{
    const translation = useTranslations("form-success")
    return(
        <main>
            <HeroSection page={translation("page")} header={translation("header")} description={"description"} />
        </main>
    );
}