"use client";
import { useState } from "react";
import { FaFilm } from "react-icons/fa6";
import ServiceCard from "@/components/ui/ServiceCard";

const ServiceGridList = ({
  className,
}: {
  className?: string;
}): React.ReactElement => {
  const [services, setServices] = useState([
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
  ]);

  return (
    <div
      className={`grid grid-cols-4 md:grid-cols-12 gap-x-5 gap-y-12 justify-items-center ${className}`}
    >
      {services.map((service, index) => {
        return (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            href={service.href}
            Icon={service.icon}
            className="col-span-4 md:col-span-6"
          >
            voire les offres
          </ServiceCard>
        );
      })}
    </div>
  );
};

export default ServiceGridList;
