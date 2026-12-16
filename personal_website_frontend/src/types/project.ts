
type featureType = {
    title: string;
    icon: string;
    description: string;
}

type techType = {
    title: string;
    icon: string;
    prefix: string;
}

type architectType = {
    title: string;
    description: string;
    url_image: string;
}

export type projectType ={
    id: number;
    slug: string;
    tag?: string;
    title: string;
    description: string;
    github_url?: string;
    live_url?: string;
    project_overview?: string;
    image_url?: string;
    the_problem?: string;
    the_solution?: string;
    features?: featureType[];
    techs: techType[];
    architects?: architectType[];
    result?: string[];
    future_improvements?: string[];
    demo_url: string;
}