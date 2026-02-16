import {ReactElement} from "react";
import PageHero from "@/components/ui/PageHero";
import {useTranslations} from "next-intl";

const FormSuccess = ():ReactElement=>{
    const translation = useTranslations("form-success")
    return(
        <main>
            <PageHero page={translation("page")} header={translation("header")} description={"description"} />
        </main>
    );
}