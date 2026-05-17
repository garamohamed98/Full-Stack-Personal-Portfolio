"use client"
import React, {Dispatch, ReactElement, SetStateAction, useState} from "react";
import HeroSection from "@/components/Sections/HeroSection";
import {useTranslations} from "next-intl";
import CurvedSection from "@/components/Sections/CurvedSection";
import CurvedWhiteBlockSection from "@/components/Sections/CurvedWhiteBlockSection";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import CardAction from "@/components/ui/CardAction";
import Card from "@/components/ui/Card";
import {FaCheck} from "react-icons/fa6";
import Modal from "@/components/ui/Modal";
import FieldSet from "@/components/ui/FieldSet";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import DatePicker from "@/components/ui/DatePicker";
import {Controller, FormProvider, useForm, useFormContext} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import z from "zod";
import {getServiceBySlag, getServiceByTitle, getServicesTitles} from "@/data/services";
import {serviceType} from "@/types/service";
import {useParams, useRouter} from "next/dist/client/components/navigation";
import {format} from "date-fns";

const ServiceForm =  ():ReactElement=>{
    const params = useParams<{ slug: string; locale: string }>();
    const translation = useTranslations("service_form")

    return (
        <main>
            <HeroSection
                className="flex flex-col items-center gap-10 md:gap-5"
            >
                <h1 className="animate-fadeUp text-center">
                    <span className="text-primary">{translation("header.part1")} </span>
                    <span>{translation("header.part2")}</span>
                </h1>
                <p className="text-[1.5rem] font-[400] opacity-100 animate-fadeDown text-center">{translation("header.part3")}</p>
            </HeroSection>
            <FormSection translation={translation} serviceSelectedTitle={params.slug} locale={params.locale}/>
        </main>
    )
}

export default ServiceForm;

const formSchema = (translation: ReturnType<typeof useTranslations>)=> z.object({
    serviceNeeded: z.string(),
    projectType: z.string(),
    firstName: z.string().min(1, translation("form.step2.first_name.error")),
    lastName: z.string().min(1, translation("form.step2.last_name.error")),
    email: z.email(translation("form.step2.email.error")),
    companyName: z.string(),
    country: z.string(),
    projectDescription: z.string(),
    bookingDate: z.string(),
    bookingTime: z.string(),
});

type FormValues = z.infer<ReturnType<typeof formSchema>>;

const FormSection = (
    {
        translation,
        serviceSelectedTitle,
        locale,
    }:{
        translation: ReturnType<typeof useTranslations>;
        serviceSelectedTitle: string;
        locale: string;
    }
):ReactElement=>{
    const [stepNumber, setStepNumber] = useState(0);
    const seedServiceSelected = getServiceBySlag(locale,serviceSelectedTitle);
    const [serviceSelected, setServiceSelected] = useState<serviceType | undefined>(seedServiceSelected);
    const router = useRouter();

    const methods = useForm<FormValues>({
        resolver: zodResolver(formSchema(translation)),
        mode: "onBlur",
        shouldUnregister: false,
        defaultValues:{
            projectType: "",
            bookingDate: "",
            bookingTime: ""
        },
        shouldFocusError: true,
    });
    const stepFields: (keyof FormValues)[][] = [
        ["serviceNeeded", "projectType"],
        ["firstName", "lastName", "email", "companyName", "country"],
        ["projectDescription"],
        ["bookingDate","bookingTime"],
    ];

    const stepsNumber = 5;
    const onFinalSubmit = (data: FormValues) => {
        const form = document.createElement("form");

        form.method = "POST";
        form.action = "/services/";
        form.setAttribute("data-netlify", "true");
        form.setAttribute("name", "service-form");

        const fields = {
            "form-name": "service-form",
            "bot-field": "",
            ...data,
        };

        Object.entries(fields).forEach(([key, value]) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = key;
            input.value = String(value ?? "");
            form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
    };
    return(
        <CurvedSection className="section-padding ">
            <CurvedWhiteBlockSection bodyClassName="grid grid-cols-4 md:grid-cols-12 gap-10 md:gap-20" animate={false}>
                <ul className="steps steps-vertical lg:steps-horizontal w-full col-span-4 md:col-span-12 ">
                    <li className={"step step-primary"}>{translation("steps.step1")}</li>
                    <li className={"step" + (stepNumber > 0?" step-primary":"")}>{translation("steps.step2")}</li>
                    <li className={"step" + (stepNumber > 1?" step-primary":"")}>{translation("steps.step3")}</li>
                    <li className={"step" + (stepNumber > 2?" step-primary":"")}>{translation("steps.step4")}</li>
                    <li className={"step" + (stepNumber > 3?" step-primary":"")}>{translation("steps.step5")}</li>
                </ul>
                <ServiceChosen className="col-span-4 " service={serviceSelected} />
                <FormProvider {...methods} >
                    <form
                        name="service-form"
                        method="POST"
                        data-netlify="true"
                        netlify-honeypot="bot-field"
                        onSubmit={methods.handleSubmit(onFinalSubmit)}
                        className="col-span-4 md:col-span-8 flex flex-col gap-10"
                    >
                        <input type="hidden" name="form-name" value="service-form" />
                        <input type="hidden" name="bot-field" value="" />
                        {stepNumber == 0 && <Step1Form translation={translation} serviceSelected={serviceSelected} setServiceSelected={setServiceSelected} locale={locale}  />}
                        {stepNumber == 1 && <Step2Form translation={translation} />}
                        {stepNumber == 2 && <Step3Form translation={translation}/>}
                        {stepNumber == 3 && <Step4Form translation={translation} />}
                        {stepNumber == 4 && <Step5Review translation={translation} />}
                        <div className="flex flex-row gap-4 justify-between">
                            <Button type="button" className="btn-outline w-35" onClick={()=>{
                                if(stepNumber > 0){
                                    setStepNumber(prv=>prv-1);
                                }
                                if(stepNumber == 0){
                                    router.push("/services")
                                }
                            }}>{stepNumber == 0?"Cancel":"Previous"}</Button>
                            {stepNumber < stepsNumber - 1 && (
                                <Button
                                    type="button"
                                    className="w-35"
                                    onClick={async () => {
                                        const valid = await methods.trigger(stepFields[stepNumber]);
                                        if (valid) setStepNumber((p) => p + 1);
                                    }}
                                >
                                    Next
                                </Button>
                            )}
                            {stepNumber === stepsNumber - 1 && (
                                <Button type="submit" className="w-35">
                                    Send
                                </Button>
                            )}
                        </div>
                    </form>
                </FormProvider>
            </CurvedWhiteBlockSection>
        </CurvedSection>
    )
}

const ServiceChosen = (
    {
        className,
        service,
    }:{
        className?: string;
        service: serviceType | undefined;
    }
) : ReactElement=>{
    const translation = useTranslations("services");

    if(service == undefined){
        return (
            <div className={className + " flex flex-col items-center justify-center"}>
                <h3>{translation("no-service")}</h3>
            </div>
        )
    }

    return(
        <Card
            className={`${className} h-fit`}
            modalId="service_chosen"
        >
            <h3 className="card-title m-0! text-[18px] font-[600]">{service.title}</h3>
            <p className="m-0 ">{service.description}</p>
            <hr className="opacity-10" />
            <div className="flex flex-wrap gap-2">
                {
                    service.techs.map((tag, index) => (
                        <Badge key={index}>{tag}</Badge>
                    ))
                }
            </div>
            <CardAction />
        </Card>
    )
}


const Step1Form = (
    {
        translation,
        setServiceSelected,
        serviceSelected,
        locale,
    }:{
        translation: ReturnType<typeof useTranslations>;
        setServiceSelected:Dispatch<SetStateAction<serviceType | undefined>>;
        serviceSelected:serviceType | undefined;
        locale:string;
    }
):ReactElement =>{
    const {register, setValue} = useFormContext<FormValues>()
    const servicesTitles = getServicesTitles(locale);
    return(
        <div className={`grid grid-cols-4 md:grid-cols-12 w-full gap-8`}>
            <h2 className="text-[1.5rem] col-span-4 md:col-span-12">{translation("form.step1.title")}</h2>
            <Select
                className="w-full col-span-4 md:col-span-12  $$input $$input-ghost"
                placeholder={translation("form.step1.service_needed.placeholder")}
                {...register("serviceNeeded")}
                value={serviceSelected? serviceSelected.title :translation("form.step1.service_needed.other")}
                onChange={(e) => {
                    setValue("serviceNeeded", e.target.value);
                    setServiceSelected(getServiceByTitle(locale,e.target.value));
                }}
            >
                <option value="" disabled hidden={true}></option>
                {(servicesTitles.map(serviceTitle => (
                    <option key={serviceTitle} value={serviceTitle}>{serviceTitle}</option>
                )))}
                <option value="other">Other</option>
            </Select>
            <Select
                className="w-full col-span-4 md:col-span-12  $$input $$input-ghost"
                placeholder={translation("form.step1.project_type.placeholder")}
                {...register("projectType")}
            >
                <option value="" disabled hidden={true}></option>
                <option value="startup">{translation("form.step1.project_type.startup")}</option>
                <option value="company">{translation("form.step1.project_type.company")}</option>
                <option value="personal">{translation("form.step1.project_type.personal")}</option>
            </Select>
        </div>
    )
}

const Step2Form = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    const {register, formState:{errors, touchedFields }} = useFormContext<FormValues>()
    return(
        <div className={`grid grid-cols-4 md:grid-cols-12 w-full gap-8 `}>
            <h2 className="text-[1.5rem] col-span-4 md:col-span-12">{translation("form.step2.title")}</h2>
            <div className="col-span-4 md:col-span-6 relative">
                <Input
                    type="text"
                    placeholder={translation("form.step2.first_name.placeholder")}
                    className="w-full"
                    inputClassName={`${touchedFields.firstName && errors.firstName?"input-error":""} $$input $$input-ghost`}
                    {...register("firstName")}
                />
                <span className="text-red absolute -bottom-5 left-0 text-red text-[0.8rem]">
                    {(touchedFields.firstName && errors.firstName && <span>{errors.firstName.message}</span>)}
                </span>
            </div>
            <div className="col-span-4 md:col-span-6 flex flex-col relative">
                <Input
                    type="text"
                    placeholder={translation("form.step2.last_name.placeholder")}
                    className="w-full"
                    inputClassName={`${touchedFields.lastName && errors.lastName?"input-error":""} $$input $$input-ghost`}
                    {...register("lastName")}
                />
                <span className="text-red absolute -bottom-5 left-0 text-red text-[0.8rem]">
                    {(touchedFields.lastName && errors.lastName && <span>{errors.lastName.message}</span>)}
                </span>
            </div>
            <div className="col-span-4 md:col-span-6  flex flex-col relative">
                <Input
                    type="text"
                    placeholder={translation("form.step2.email.placeholder")}
                    className="w-full col-span-12 md:col-span-6"
                    inputClassName={`${touchedFields.email && errors.email?"input-error":""} $$input $$input-ghost`}
                    {...register("email")}
                />
                <span className="text-red absolute -bottom-5 left-0 text-red text-[0.8rem]">
                    {(touchedFields.email && errors.email && <span>{errors.email.message}</span>)}
                </span>
            </div>
            <Input
                type="text"
                placeholder={translation("form.step2.company_name.placeholder")}
                className="w-full col-span-4 md:col-span-6  flex flex-col"
                inputClassName="$$input $$input-ghost"
                {...register("companyName")}
            />
            <Input
                type="text"
                placeholder={translation("form.step2.country.placeholder")}
                className="w-full col-span-4 md:col-span-6 flex flex-col"
                inputClassName="$$input $$input-ghost"
                {...register("country")}
            />
        </div>
    )
}

const Step3Form = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    const {register} = useFormContext<FormValues>()
    return(
        <div className={`grid grid-cols-4 md:grid-cols-12 w-full gap-8`}>
            <h2 className="text-[1.5rem] col-span-4 md:col-span-12">{translation("form.step3.title")}</h2>
            <Textarea
                placeholder={translation("form.step3.project_description.placeholder")}
                {...register("projectDescription")}
                className="w-full col-span-4 md:col-span-12"
            />
        </div>
    )
}

const Step4Form = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    const {register, control} = useFormContext<FormValues>()
    const timeSlots = [
        "08:00",
        "08:30",
        "09:00",
        "09:30",
        "10:00",
        "10:30",
        "11:00",
        "14:00",
        "14:30",
        "15:00",
        "15:30",
        "16:00",
    ];
    return(
        <div className={`grid grid-cols-4 md:grid-cols-12 w-full gap-8`}>
            <h2 className="text-[1.5rem] col-span-4 md:col-span-12">{translation("form.step4.title")}</h2>
            <Controller
                control={control}
                name="bookingDate"
                render={({ field }) => (
                    <DatePicker
                        className="col-span-4 md:col-span-6 w-fit"
                        placeholder={translation("form.step4.booking_date.placeholder")}
                        date={field.value ? new Date(field.value) : undefined}
                        onDateChange={(date) => field.onChange(date ? date.toISOString() : "")}
                    />
                )}
            />
            <Select
                className="w-full col-span-4 md:col-span-6 "
                selectClassName="$$input $$input-ghost"
                placeholder={translation("form.step4.booking_time.placeholder")}
                {...register("bookingTime")}
            >
                <option value="" disabled hidden={true}></option>
                {
                    timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>{slot}</option>
                    ))
                }
            </Select>
        </div>
    )
}

const Step5Review = (
    {
        translation,
    }:{
        translation: ReturnType<typeof useTranslations>;
    }
):ReactElement =>{
    const { getValues } = useFormContext<FormValues>();
    const data = getValues();
    return(
        <div className={`grid grid-cols-4 md:grid-cols-12 w-full gap-4`}>
            <h2 className="text-[1.5rem] col-span-4 md:col-span-12">{translation("form.step5.title")}</h2>
            <hr className="opacity-10 col-span-4 md:col-span-12" />
            <h3 className="text-primary capitalize text-[1rem] font-[700] col-span-4 md:col-span-12">{translation("steps.step1")}</h3>

            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500] ">{translation("form.step1.service_needed.placeholder")}: </span>
                <span className="font-[300] ">{data.serviceNeeded}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500]">{translation("form.step1.project_type.placeholder")}: </span>
                <span className="font-[300]">{data.projectType}</span>
            </div>
            <hr className="opacity-10 col-span-4 md:col-span-12" />
            <h3 className="text-primary capitalize text-[1rem] font-[700] col-span-4 md:col-span-12">{translation("steps.step2")}</h3>

            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500] ">{translation("form.step2.first_name.placeholder")}: </span>
                <span className="font-[300] ">{data.firstName}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500]">{translation("form.step2.last_name.placeholder")}: </span>
                <span className="font-[300]">{data.lastName}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500]">{translation("form.step2.email.placeholder")}: </span>
                <span className="font-[300]">{data.email}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500]">{translation("form.step2.company_name.placeholder")}: </span>
                <span className="font-[300]">{data.companyName}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500]">{translation("form.step2.country.placeholder")}: </span>
                <span className="font-[300]">{data.country}</span>
            </div>
            <hr className="opacity-10 col-span-4 md:col-span-12" />
            <h3 className="text-primary capitalize text-[1rem] font-[700] col-span-4 md:col-span-12">{translation("steps.step3")}</h3>

            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500] ">{translation("form.step3.project_description.placeholder")}: </span>
                <span className="font-[300] ">{data.projectDescription}</span>
            </div>
            <hr className="opacity-10 col-span-4 md:col-span-12" />
            <h3 className="text-primary capitalize text-[1rem] font-[700] col-span-4 md:col-span-12">{translation("steps.step4")}</h3>

            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500] ">{translation("form.step4.booking_date.placeholder")}: </span>
                <span className="font-[300] ">{data.bookingDate??format(data.bookingDate,"PPP")}</span>
            </div>
            <div className="flex flex-row gap-2 col-span-6">
                <span className="font-[500] ">{translation("form.step4.booking_time.placeholder")}: </span>
                <span className="font-[300] ">{data.bookingTime}</span>
            </div>
        </div>
    )
}