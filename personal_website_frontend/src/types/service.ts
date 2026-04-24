type useCase = {
    title:string;
    icon:string;
    description:string;
}

type techUsed = {
    title:string;
    icon:string;
}

type developmentProcess = {
    title:string;
    description:string;
}

export type serviceType = {
    id: number;
    slug: string;
    techs: string[];
    title: string;
    description: string;
    clearDescription: string;
    problems: string[];
    solutions: string[];
    useCases: useCase[];
    techsUsed: techUsed[];
    developmentProcesses: developmentProcess[];
    theHelp: string[];
    serviceIncludes: string[];
}