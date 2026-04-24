import {ReactElement} from "react";
import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedPanel from "@/components/ui/CurvedPanel";
import PackOrderForm from "@/components/forms/PackOrderForm";
import HeadCurvedSidePanel from "@/components/ui/HeadCurvedSidePanel";
import Pack from "@/components/ui/Pack";

const PackageForm = (
    {
        params
    }:{
        params:{
            packageId:string
        }
    }
): ReactElement =>{
    const translation = useTranslations("package_form")
    return (
        <main>
            <HeroSection
                page={translation("page")}
                header={"Gestion des réseaux sociaux"}
                description={"Nous créons et gérons votre présence sur Facebook, Instagram et TikTok avec du contenu engageant qui transforme vos abonnés en clients. De la photographie culinaire irrésistible aux coulisses en stories, nous savons comment rendre votre marque incontournable."}
            />

            <FormSection />
        </main>
    )
}

export default PackageForm;


const FormSection = ():ReactElement=> {
    return (
        <CurvedSection className="section-grid section-padding">
            <FormGrid className="col-span-12 md:col-span-8"/>
            <InfoGrid className="col-span-12 md:col-span-4" />
        </CurvedSection>
    )
}

const FormGrid = (
    {
        className,
    }:{
        className?: string;
    }
):ReactElement =>{
    return (
            <CurvedPanel className={`${className}`}>
                <PackOrderForm />
            </CurvedPanel>
    )
}

const InfoGrid = (
    {
        className,
    }:{
        className?: string;
    }
):ReactElement=> {
    return (
        <div className={`${className} flex flex-col gap-5`}>
            <HeadCurvedSidePanel className="w-full">
                <Pack
                    title="Pack Starter"
                    description="Pour créer rapidement une présence visuelle professionnelle"
                    features={[
                        "Création de 3 visuels par mois pour réseaux sociaux",
                        "Design de logo simple",
                        "Templates de base pour publications",
                        "Révisions illimitées",
                    ]}
                    price="180"
                    currencyPerTime="DT/MOIS"
                />
            </HeadCurvedSidePanel>
            <div className="p-10 bg-white-base rounded-lg ">
                <h3>Description</h3>
                <p>
                    Donnez vie à votre marque avec des vidéos captivantes !
                    Ce que nous faisons pour vous :
                    Création de vidéos promotionnelles mettant en valeur votre entreprise
                    Production de témoignages clients
                    Captation de coulisses et contenus exclusifs pour les réseaux sociaux
                    Conception de vidéos explicatives animées
                    Montage du contenu brut pour des vidéos professionnelles et percutantes
                    Optimisation des vidéos pour chaque plateforme (Instagram Reels, TikTok, YouTube, Facebook)
                    Idéal pour :
                    Restaurants souhaitant montrer la préparation des plats et l’ambiance
                    Boutiques et commerces mettant en avant les caractéristiques et avantages des produits
                    Prestataires de services expliquant leurs processus et expertises
                    Toute entreprise cherchant à augmenter l’engagement et la portée de sa communication
                    Ce qui est inclus :
                    Tournage vidéo professionnel sur site
                    Montage complet avec musique et graphismes
                    Versions adaptées à chaque plateforme sociale
                    Optimisation des miniatures et titres
                    Référencement vidéo pour YouTube et réseaux sociaux
                    Livraison des rushes pour vos archives
                </p>
            </div>
        </div>
    )
}