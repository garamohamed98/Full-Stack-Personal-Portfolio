import Link from "next/link";
import Image from "next/image";
import {Card, CardContent} from "@/components/ui/Card";
import {Badge} from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import {Separator} from "@/components/ui/separator";
import React from "react";
import {Project} from "next/dist/build/swc/types";
import {projectType} from "@/types/project";

const ProjectSummaryCard = (
    {
        project,
        className,
        ...props
    }:{
        project: projectType;
        className?: string;
    }
)=>{
    return(
        <Card
            {...props}
            className={`transition-all duration-300 ease-in-out hover:scale-102 hover:shadow-sm h-full ${className}`}
        >

            <CardContent className="flex flex-col h-full gap-2 ">
                {project.image_url && (
                    <Link href={`/projects/${project.slug}`} className="flex flex-col gap-2 cursor-pointer border border-border rounded rounded-lg">
                        <div className="relative w-full aspect-video rounded rounded-lg">
                            <Image src={project.image_url} alt="personal-portfolioimage" fill className="object-cover rounded rounded-lg" />
                        </div>
                    </Link>
                )}
                <Link href={`/projects/${project.slug}`} className="flex flex-col gap-2 cursor-pointer ">
                    {project.tag && (
                        <Badge variant="outline">{project.tag}</Badge>
                    )}
                    <h3 className="card-title m-0 text-xl font-[600]">{project.title}</h3>
                    <p className="m-0 text-muted-foreground ">{project.description}</p>
                    <div className="flex flex-wrap gap-2 ">
                        {
                            project.techs.map((tech, index)=>{
                                return(
                                    <Badge key={index} variant="secondary">
                                        <Icon query={tech.icon} prefix={tech.prefix} width={12} />
                                        {tech.title}
                                    </Badge>
                                )
                            })
                        }
                    </div>
                </Link>

                <div className="flex flex-col gap-2 justify-end  flex-1 h-full items-end " >
                    <Separator  />
                    <div className="flex flex-row gap-4 items-center">
                        {
                            project.github_url && (
                                <a href={project.github_url} target="_blank" className="transition-transform duration-300 hover:scale-110 cursor-pointer flex flex-row items-center gap-2">
                                    <Icon query="github" width={15} prefix={"simple-icons"} className=" transition-transform duration-300 group-hover:scale-125"/>
                                    <span>Github link</span>
                                </a>
                            )
                        }
                        {
                            project.live_url && (
                                <a href={project.live_url} target="_blank" className="transition-transform duration-300 hover:scale-110 cursor-pointer flex flex-row items-center gap-2">
                                    <Icon query="globe" width={15} prefix={"lucide"} className=" transition-transform duration-300 group-hover:scale-125 "/>
                                    <span>Live link</span>
                                </a>
                            )
                        }
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default ProjectSummaryCard;