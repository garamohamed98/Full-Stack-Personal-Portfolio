import { Icon as ReactIcon } from "@iconify/react";

export default async function Icon(
    {
        query,
        prefix,
        width,
        className
    }:{
        query: string;
        prefix: string;
        width: number;
        className?:string;
    }
){
    const request = await fetch(`https://api.iconify.design/search?query=${query}&prefix=${prefix}&limit=1`)
    const data = await request.json();
    return(
        <ReactIcon icon={data.icons[0]} width={width} className={className ?? ""} />
    )
}
