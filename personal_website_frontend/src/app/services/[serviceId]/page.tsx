import {ReactElement} from "react";
import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import Pack from "@/components/ui/Pack";
import CurvedSection from "@/components/Sections/CurvedSection";
import ImageCarouselCard from "@/components/ui/ImageCarouselCard";

const ServicePackages = (
    {
        params
    }:{
        params:{
            serviceId:string;
        };
    }):ReactElement=>{
    const translation = useTranslations("service_packages")
    const data = [
        {
            id: 1,
            title: "Pack Starter",
            description: "Pour créer rapidement une présence visuelle professionnelle",
            features: [
                "Création de 3 visuels par mois pour réseaux sociaux",
                "Design de logo simple",
                "Templates de base pour publications",
                "Révisions illimitées",
            ],
            price: 180,
        },
        {
            id: 1,
            title: "Pack Starter",
            description: "Pour créer rapidement une présence visuelle professionnelle",
            features: [
                "Création de 3 visuels par mois pour réseaux sociaux",
                "Design de logo simple",
                "Templates de base pour publications",
                "Révisions illimitées",
            ],
            price: 180,
        },
        {
            id: 1,
            title: "Pack Starter",
            description: "Pour créer rapidement une présence visuelle professionnelle",
            features: [
                "Création de 3 visuels par mois pour réseaux sociaux",
                "Design de logo simple",
                "Templates de base pour publications",
                "Révisions illimitées",
            ],
            price: 180,
        }
    ]
    return (
        <main>
            <HeroSection
                page={translation("page")}
                header={"Gestion des réseaux sociaux"}
                description={"Nous créons et gérons votre présence sur Facebook, Instagram et TikTok avec du contenu engageant qui transforme vos abonnés en clients. De la photographie culinaire irrésistible aux coulisses en stories, nous savons comment rendre votre marque incontournable."}
            >
                <div className="grid grid-cols-4 md:grid-cols-12 gap-8">
                    {data.map((pack,index)=>{
                        return(
                            <Pack
                                key={index}
                                title={pack.title}
                                description={pack.description}
                                features={pack.features}
                                price={pack.price.toString()}
                                currencyPerTime={"dt/month"}
                                ctButton={"Oreder"}
                                className="col-span-4"
                                href={`${params.serviceId}/packages/${pack.id}`}
                            />
                    )
                    })}
                </div>
            </HeroSection>
            <ServiceDetailsSection title={translation("section1.title")} description={translation("section1.description")}/>
        </main>
    )
}

export default ServicePackages;


const ServiceDetailsSection = (
    {
        title,
        description,
    }:{
        title: string;
        description: string;
    }):ReactElement=>{
    return (
        <CurvedSection className="section-grid section-padding">
            <h2 className="col-span-12">{title}</h2>
            <p className="col-span-8">{description}</p>
                <ImageCarouselCard src={"/images/sousse-tunisie.jpg"} alt={"sousse-tunisie"} className="col-span-4"/>
        </CurvedSection>
    )
}