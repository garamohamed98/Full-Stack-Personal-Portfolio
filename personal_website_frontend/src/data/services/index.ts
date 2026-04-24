// src/data/services/index.ts
import { services_en } from "./en";
import type { serviceType } from "@/types/service";

// single source of truth for supported locales
export const supportedLocales = ["en", "fr"] as const;
export type LocaleType = typeof supportedLocales[number]; // "en" | "fr"

const servicesMap: Record<LocaleType, serviceType[]> = {
    en: services_en,
    fr: services_en, // fallback to en until fr is ready
};

export const getServices = (locale: string): serviceType[] => {
    const safeLocale = supportedLocales.includes(locale as LocaleType)
        ? (locale as LocaleType)
        : "en";
    return servicesMap[safeLocale];
}

export const getServiceById = (locale: string, id: number):serviceType | undefined => {
    return getServices(locale).find(service => service.id === id);
}

export const getServiceByTitle = (locale: string, title: string): serviceType | undefined => {
    return getServices(locale).find(service => service.title == title);
}

export const getServiceBySlag = (locale:string, slug:string):serviceType | undefined =>{
    return getServices(locale).find(service=>service.slug == slug);
}

export const getServicesTitles = (locale: string): string[] => {
    return getServices(locale).map(service => service.title);
}