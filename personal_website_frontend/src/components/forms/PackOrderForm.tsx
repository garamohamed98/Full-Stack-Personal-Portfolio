import {ReactElement} from "react";
import {Input} from "@/components/ui/Input";
import {useTranslations} from "next-intl";
import FieldSet from "@/components/ui/FieldSet";
import Checkbox from "@/components/ui/Checkbox";
import DatePicker from "@/components/ui/DatePicker";
import {Button} from "@/components/ui/Button";
import {Textarea} from "@/components/ui/Textarea";

const PackOrderForm = ():ReactElement=>{
    const translation = useTranslations("pack_order_form");

    return (
        <form className="grid grid-cols-12 gap-2 md:gap-6">
            <h3 className="col-span-12">{translation("title")}</h3>
            <FieldSet className="col-span-12 grid grid-cols-12" title={translation("group1.title")}>
                <HalfTextInput placeholder="nom de l'entreprise"   />
                <HalfTextInput placeholder="Secteur d’activité"  />
                <FullTextInput placeholder="Adresse de l’entreprise"   />
                <FullTextInput placeholder="Site web de l’entreprise"   />
            </FieldSet>
            <FieldSet className="col-span-12 grid grid-cols-12" title={translation("group2.title")}>
                <HalfTextInput placeholder="Prénom" />
                <HalfTextInput placeholder="Nom" />
                <HalfTextInput placeholder="Post / Fonction" />
                <HalfTextInput placeholder="Adresse e-mail" />
                <HalfTextInput placeholder="Numéro de téléphone" />
            </FieldSet>
            <FieldSet className="col-span-12 grid grid-cols-12" title={translation("group3.title")}>
                <Textarea className="col-span-12 w-full" placeholder="Objectifs du projet / de la campagne"/>
                <Textarea className="col-span-12 w-full" placeholder="Public cible"/>
                <FieldSet className="col-span-12 w-full flex flex-wrap gap-y-5 gap-x-20" title={translation("group3.group.title")}>
                    <Checkbox label={translation("group3.group.label1")} />
                    <Checkbox label={translation("group3.group.label2")} />
                    <Checkbox label={translation("group3.group.label3")} />
                    <Checkbox label={translation("group3.group.label4")} />
                    <Checkbox label={translation("group3.group.label5")} />
                    <Checkbox label={translation("group3.group.label6")} />
                    <Checkbox label={translation("group3.group.label7")} />
                </FieldSet>
            </FieldSet>
            <FieldSet className="col-span-12 w-full grid grid-cols-12" title={translation("group4.title")}>
                <DatePicker className="col-span-12" placeholder="Date de démarrage souhaitée" />
                <FieldSet className="col-span-12 w-full flex flex-wrap gap-y-5 gap-x-20" title={"Durée du projet"} >
                    <Checkbox label="Ponctuel" />
                    <Checkbox label="Mensuel" />
                    <Checkbox label="Continu" />
                </FieldSet>
            </FieldSet>
            <FieldSet className="col-span-12 w-full " title={translation("group5.title")} >
                <Textarea className="w-full" />
            </FieldSet>
            <Button className="col-span-12 w-full" >
                Envoyer
            </Button>
        </form>
    )
}

export default PackOrderForm;

const FullTextInput = (
    {
        placeholder,
    }:{
        placeholder:string;
    }
):ReactElement=>{
    return (
        <Input type="text" placeholder={placeholder} className={"w-full col-span-12 md:col-span-12 $$input $$input-ghost"}  />
    )
}

const HalfTextInput = (
    {
        placeholder,
    }:{
        placeholder:string;
    }
):ReactElement=>{
    return (
        <Input type="text" placeholder={placeholder} className={"w-full col-span-12 md:col-span-6 $$input $$input-ghost"}  />
    )
}