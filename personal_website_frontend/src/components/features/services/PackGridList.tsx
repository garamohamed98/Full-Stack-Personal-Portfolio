"use client";
import Pack from "@/components/ui/Pack";
import { features, title } from "process";
import { useState } from "react";

const PackGridList = () => {
  const [packs, setPacks] = useState([
    {
      title: "Pack Basic",
      description: "Un pack idéal pour les petites entreprises qui débutent.",
      features: [
        "Création de site web basique",
        "Hébergement web",
        "Support par e-mail",
      ],
      price: "180",
      currencyPerTime: "TND/mois",
      ctButton: "Demander",
    },
    {
      title: "Pack Basic",
      description: "Un pack idéal pour les petites entreprises qui débutent.",
      features: [
        "Création de site web basique",
        "Hébergement web",
        "Support par e-mail",
      ],
      price: "180",
      currencyPerTime: "TND/mois",
      ctButton: "Demander",
    },
    {
      title: "Pack Basic",
      description: "Un pack idéal pour les petites entreprises qui débutent.",
      features: [
        "Création de site web basique",
        "Hébergement web",
        "Support par e-mail",
      ],
      price: "180",
      currencyPerTime: "TND/mois",
      ctButton: "Demander",
    },
    
  ]);
  return (
    <div className="grid grid-cols-4 md:grid-cols-12 gap-8">
      {packs.map((pack, index) => {
        return (
          <Pack
            key={index}
            className="col-span-4"
            title={pack.title}
            description={pack.description}
            features={pack.features}
            price={pack.price}
            currencyPerTime={pack.currencyPerTime}
            ctButton={pack.ctButton}
            href={""}
          />
        );
      })}
    </div>
  );
};

export default PackGridList;
