"use client"
import {Separator} from "@/components/ui/separator";
import React from "react";
import {Check} from "lucide-react";
import {FormValues} from "@/features/book/schema";
import {Calendar} from "@/components/ui/calendar";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from "@/components/ui/Select";
import {Field, FieldLabel} from "@/components/ui/field";

const BookForm = ()=>{
    const [stepNumber, setStepNumber] = React.useState(1);
    const [formData, setFormData] = React.useState<FormValues>(
        {
            bookingDate: undefined as unknown as Date,
            bookingTime: "",
            fullName: "",
            email: "",
            talkingLanguage: "en",
            companyName: "",
            country: "",
            note: "",
        }
    )
    return (
        <div className="grid grid-cols-4 md:grid-cols-12 gap-4 items-center">
            <Stepper stepNumber={stepNumber} className="col-span-4 " />
            <form className="col-span-4 md:col-span-8 w-full">
                {
                    stepNumber === 1 && (
                        <DatTimeForm
                            date={formData.bookingDate}
                            time={formData.bookingTime}
                            onDateChange={(newDate)=>{
                                setFormData((oldForm)=>(
                                    {
                                        ...oldForm,
                                        bookingDate: newDate,
                                    }
                                ))
                            }}
                            onTimeChange={(newTime)=>{
                                setFormData((oldForm)=>(
                                    {
                                        ...oldForm,
                                        bookingTime: newTime,
                                    }
                                ))
                            }}
                        />
                    )
                }
            </form>
        </div>
    )
}
export default BookForm;

const DatTimeForm = (
    {
        date,
        time,
        onDateChange,
        onTimeChange
    }:{
        date: Date;
        time: string;
        onDateChange: (newDate :Date)=>void;
        onTimeChange: (newTime:string) => void;
    }
)=>{

    const TIME: string[] = [
        "08:00",
        "08:30",
        "09:00",
        "09:30",
        "10:00",
        "10:30",
        "11:00",
        "11:30",
        "12:00",
        "12:30",
        "13:00",
        "13:30",
        "14:00",
        "14:30",
        "15:00",
    ];

    return(
        <div className=" w-full  items-center gap-8 [white-space:normal]">

            <div className="flex flex-col gap-4  items-center justify-center w-full ">
                <div className="w-full">
                    <h2 className="text-3xl font-bold capitalize">Choose your <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">date and time</span></h2>
                    <p className="text-muted-foreground">Pick the date and start time that work best for you.</p>
                </div>
                <Field>
                    <FieldLabel htmlFor="date">Date: </FieldLabel>
                    <Calendar
                        id="date"
                        mode="single"
                        required
                        selected={date}
                        onSelect={onDateChange}
                        className="rounded-lg border w-full"
                        captionLayout="dropdown"
                    />
                </Field>
                <Field>
                    <FieldLabel htmlFor="time">Time: </FieldLabel>
                    <Select id="time" value={time} onValueChange={(newTime)=>{onTimeChange(newTime??"")}} disabled={date == undefined}>
                        <SelectTrigger className="w-full ">
                            <SelectValue placeholder="Select a time" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Start time</SelectLabel>

                                {TIME.map((item) => (
                                    <SelectItem key={item} value={item}>
                                        {item}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </Field>
            </div>
        </div>
    )
}


const Stepper = (
    {
        stepNumber,
        className,
        ...props
    }:{
        stepNumber: number;
        className?: string;
    }
)=>{

    const steps = [
        {
            id: 1,
            title: "Pick date and time"
        },
        {
            id: 2,
            title: "Contact Infos"
        },
        {
            id: 3,
            title: "Note (optional)"
        },
        {
            id: 4,
            title: "confirm"
        }
    ]

    return (
        <div  className={`${className} flex flex-col items-center `}>
            <div  className={`flex flex-row md:flex-col w-fit justify-between `}>
                {steps.map((step, index) => (
                    <div className="flex flex-col md:flex-row gap-2 items-start  w-full " key={index}>
                        <div className="flex flex-row md:flex-col items-center w-full md:w-fit ">
                            {
                                stepNumber <= step.id?stepNumber == step.id?(
                                        <div className="h-10 w-10 p-4 rounded rounded-full border border-primary flex flex-col items-center justify-center text-primary">
                                            <span >{step.id}</span>
                                        </div>
                                ):(
                                    <div className="h-10 w-10 p-4 rounded rounded-full border border-muted-foreground flex flex-col items-center justify-center text-muted-foreground">
                                        <span >{step.id}</span>
                                    </div>
                                ):(
                                    <div className="h-10 w-10 p-4 rounded rounded-full bg-primary flex flex-col items-center justify-center text-base-100">
                                        <Check />
                                    </div>
                                )
                            }
                            {
                                step.id < steps.length && (
                                    <div className="w-full flex flex-row md:justify-center md:min-h-10 w-full md:h-full">
                                        <Separator orientation="vertical" className="hidden md:block" />
                                        <Separator  className="block md:hidden" />
                                    </div>
                                )
                            }
                        </div>
                        <div className="pt-3">
                            <p className="text-muted-foreground items-center ">{step.title}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}