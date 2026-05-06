import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import {ReactElement} from "react";
import CurvedSection from "@/components/Sections/CurvedSection";

const Projects =(
    {
        params
    }:{
        params:{locale:string}
    }
)=>{
    const translation = useTranslations("projects");
    return(
        <main>
            <HeroSection
                page={translation("page")}
                header={translation("header")}
                description={translation("description")}
            />
            <ProjectsSection translation={translation} locale={params.locale} />
        </main>
    )
}

export default Projects;

const ProjectsSection = (
    {
        translation,
        locale
    }:
    {
        translation:ReturnType<typeof useTranslations>;
        locale:string;
    }
): ReactElement =>{
    return (
        <CurvedSection>
            <h1>first section</h1>
        </CurvedSection>
    )
}