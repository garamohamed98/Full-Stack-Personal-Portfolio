import {projectType} from "@/types/project";
import {project_en} from "@/data/projects/en";

export const supportedLocales = ["en","fr"] as const;
export type LocaleType = typeof supportedLocales[number];

const projectsMap: Record<LocaleType, projectType[]> = {
    en: project_en,
    fr: project_en
};

export const getProjects = (locale: string): projectType[]=>{
    const safeLocale = supportedLocales.includes(locale as LocaleType)
        ? (locale as LocaleType)
        : "en";

    return projectsMap[safeLocale];
}

export const getProjectBySlag = (locale:string, slug:string)=>{
    return getProjects(locale).find(project => project.slug === slug);
}