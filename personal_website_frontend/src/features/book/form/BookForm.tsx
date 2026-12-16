"use client"
import {Separator} from "@/components/ui/separator";
import React from "react";
import {ArrowRight, CalendarDays, Check, Clock, Mail} from "lucide-react";
import {
    contactSchema,
    formSchema,
    FormValues,
    noteSchema,
    scheduleSchema,
    TalkingLanguage
} from "@/features/book/schema";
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
import {Button} from "@/components/ui/Button";
import {Input} from "@/components/ui/Input";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";
import {Textarea} from "@/components/ui/Textarea";
import {Card, CardContent} from "@/components/ui/Card";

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
    const [errors, setErrors] = React.useState<
        Partial<Record<keyof FormValues, string>>
    >({});

    const [isLoading, setIsLoading] = React.useState(false);
    const [submitError, setSubmitError] = React.useState<string | null>(null);

    const validateCurrentStep = () => {
        const schema =
            stepNumber === 1
                ? scheduleSchema
                : stepNumber === 2
                    ? contactSchema
                    : stepNumber === 3
                        ? noteSchema
                    : formSchema;

        const result = schema.safeParse(formData);

        if (!result.success) {
            const newErrors: Partial<Record<keyof FormValues, string>> = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0] as keyof FormValues;
                newErrors[field] = issue.message;
            });

            setErrors(newErrors);
            return false;
        }

        setErrors({});
        return true;
    };

    const handleNext = ()=>{
        if(stepNumber > 3 ) return;
        if(!validateCurrentStep()) return;
        setStepNumber((step)=>step+1);
    }

    const handlePrevious = ()=>{
        if(stepNumber < 2 ) return;
        setStepNumber((step)=>step-1);
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>)=>{
        event.preventDefault();
        if(stepNumber != 4 ) return;
        if(!validateCurrentStep()) return;
        setIsLoading(true);
        setSubmitError(null);

        const payload = new URLSearchParams({
            "form-name": "booking-form",
            "bot-field": "",

            bookingDate: formData.bookingDate
                ? formData.bookingDate.toISOString()
                : "",
            bookingTime: formData.bookingTime,
            fullName: formData.fullName,
            email: formData.email,
            talkingLanguage: formData.talkingLanguage,
            companyName: formData.companyName ?? "",
            country: formData.country ?? "",
            note: formData.note ?? "",
        }).toString();

        try {
            const response = await fetch("/__forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: payload,
            });
            if(response.ok) {
                setStepNumber(5);
                return;
            }
            setSubmitError("Something went wrong. Please try again.");
        } catch (error) {
            setSubmitError("Something went wrong. Please try again.");
            console.error("Form submission error:", error);
        } finally {
            setIsLoading(false);
        }
    }

    const handleBookAgain = ()=>{
        setFormData(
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
        );
        setStepNumber(1);
    }

    return (
        <div className="grid grid-cols-4 md:grid-cols-12 gap-4 items-center ">
            <Stepper stepNumber={stepNumber} className="col-span-4 " />
            {stepNumber < 5 && (
                <form className="col-span-4 md:col-span-8 w-full flex flex-col gap-4" onSubmit={handleSubmit}>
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
                                dateError={errors.bookingDate}
                                timeError={errors.bookingTime}
                            />
                        )
                    }
                    {
                        stepNumber === 2 && (
                            <ContactForm
                                fullName={formData.fullName}
                                email={formData.email}
                                talkingLanguage={formData.talkingLanguage}
                                companyName={formData.companyName}
                                country={formData.country}
                                onFullNameChange={(newFullName) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        fullName: newFullName,
                                    }));
                                }}
                                onEmailChange={(newEmail) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        email: newEmail,
                                    }));
                                }}
                                onTalkingLanguageChange={(newTalkingLanguage) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        talkingLanguage: newTalkingLanguage,
                                    }));
                                }}
                                onCompanyNameChange={(newCompanyName) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        companyName: newCompanyName,
                                    }));
                                }}
                                onCountryChange={(newCountry) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        country: newCountry,
                                    }));
                                }}
                                fullNameError={errors.fullName}
                                emailError={errors.email}
                                talkingLanguageError={errors.talkingLanguage}
                            />
                        )
                    }
                    {
                        stepNumber === 3 && (
                            <NoteForm
                                note={formData.note}
                                onNoteChange={(newNote) => {
                                    setFormData((oldForm) => ({
                                        ...oldForm,
                                        note: newNote,
                                    }));
                                }}
                            />
                        )
                    }
                    {
                        stepNumber === 4 && (
                            <ReviewForm
                                formData={formData}
                                errors={errors}
                                submitError={submitError}
                            />
                        )
                    }
                    <div className="flex flex-row gap-2 justify-end">
                        {
                            stepNumber > 1 && stepNumber < 5 &&(
                                <Button type="button" variant="outline" size="xl" onClick={handlePrevious}>
                                    Previous
                                </Button>
                            )
                        }
                        {
                            stepNumber < 4 && (
                                <Button type="button" size="xl" onClick={handleNext}>
                                    Next
                                </Button>
                            )
                        }
                        {
                            stepNumber == 4 && (
                                <Button type="submit" size="xl" onClick={handleNext} disabled={isLoading}>
                                    {isLoading ? "Sending...":"Confirm"}
                                </Button>
                            )
                        }
                    </div>
                </form>
            )}
            {
                stepNumber === 5 && (
                    <BookingSuccess formData={formData} onBookAgain={handleBookAgain } className="col-span-4 md:col-span-8"/>
                )
            }
        </div>
    )
}
export default BookForm;

const DatTimeForm = (
    {
        date,
        time,
        onDateChange,
        onTimeChange,
        dateError,
        timeError
    }:{
        date: Date;
        time: string;
        onDateChange: (newDate :Date)=>void;
        onTimeChange: (newTime:string) => void;
        dateError?: string;
        timeError?: string;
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
        <FadeInUpDiv className="flex flex-col gap-4 [white-space:normal]">
            <div className="w-full">
                <h2 className="text-3xl font-bold capitalize">Choose your <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">date and time</span></h2>
                <p className="text-muted-foreground">Pick the date and start time that work best for you.</p>
            </div>
            <Field>
                <FieldLabel htmlFor="date">Date:<span className="text-destructive">*</span> </FieldLabel>
                {dateError && (
                    <p className="text-sm text-destructive">
                        {dateError}
                    </p>
                )}
                <Calendar
                    id="date"
                    mode="single"
                    disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return date <= today;
                    }}
                    required
                    selected={date}
                    onSelect={onDateChange}
                    className="rounded-lg border w-full"
                />
            </Field>
            <Field>
                <FieldLabel htmlFor="time">Time:<span className="text-destructive">*</span> </FieldLabel>
                {timeError && (
                    <p className="text-sm text-destructive">
                        {timeError}
                    </p>
                )}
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
        </FadeInUpDiv>
    )
}

const ContactForm = (
    {
        fullName,
        email,
        talkingLanguage,
        companyName,
        country,
        onFullNameChange,
        onEmailChange,
        onTalkingLanguageChange,
        onCompanyNameChange,
        onCountryChange,
        fullNameError,
        emailError,
        talkingLanguageError,
    }:{
        fullName: string;
        email: string;
        talkingLanguage: TalkingLanguage;
        companyName: string | undefined;
        country: string | undefined;
        onFullNameChange: (newFullName:string) => void;
        onEmailChange: (newEmail:string) => void;
        onTalkingLanguageChange: (newTalkingLanguage:TalkingLanguage) => void;
        onCompanyNameChange: (newCompanyName:string) => void;
        onCountryChange: (newCountry:string) => void;
        fullNameError?: string;
        emailError?: string;
        talkingLanguageError?: string;
    }
)=>{
    return(
        <FadeInUpDiv className="flex flex-col gap-4">
            <div className="w-full">
                <h2 className="text-3xl font-bold capitalize">
                    Your <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">contact information</span>
                </h2>
                <p className="text-muted-foreground">
                    Please provide your details so I can prepare for our meeting.
                </p>
            </div>
            <Field>
                <FieldLabel htmlFor="fullName">
                    Full Name <span className="text-destructive">*</span>
                </FieldLabel>
                {fullNameError && (
                    <p className="text-sm text-destructive">
                        {fullNameError}
                    </p>
                )}
                <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) => onFullNameChange(event.target.value)}
                    required
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="email">
                    Email Address <span className="text-destructive">*</span>
                </FieldLabel>
                {emailError && (
                    <p className="text-sm text-destructive">
                        {emailError}
                    </p>
                )}
                <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(event) => onEmailChange(event.target.value)}
                    required
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="talkingLanguage">
                    Preferred Language <span className="text-destructive">*</span>
                </FieldLabel>
                {talkingLanguageError && (
                    <p className="text-sm text-destructive">
                        {talkingLanguageError}
                    </p>
                )}
                <Select
                    value={talkingLanguage}
                    onValueChange={(value) => {
                        const result = contactSchema.shape.talkingLanguage.safeParse(value);
                        if (result.success) {
                            onTalkingLanguageChange(result.data);
                        }
                    }}
                >
                    <SelectTrigger id="talkingLanguage" className="w-full">
                        <SelectValue placeholder="Select your preferred language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="ar">Arabic</SelectItem>
                    </SelectContent>
                </Select>
            </Field>

            <Field>
                <FieldLabel htmlFor="country">Country <span className="text-muted-foreground">(Optional)</span></FieldLabel>
                <Input
                    id="country"
                    type="text"
                    placeholder="Enter your country"
                    value={country ?? ""}
                    onChange={(event) => onCountryChange(event.target.value)}
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="companyName">
                    Company Name <span className="text-muted-foreground">(Optional)</span>
                </FieldLabel>
                <Input
                    id="companyName"
                    type="text"
                    placeholder="Enter your company name"
                    value={companyName ?? ""}
                    onChange={(event) => onCompanyNameChange(event.target.value)}
                />
            </Field>
        </FadeInUpDiv>
    )
}

const NoteForm = ({
                      note,
                      onNoteChange,
                  }: {
    note: string | undefined;
    onNoteChange: (newNote: string) => void;
}) => {
    return (
        <FadeInUpDiv className="flex flex-col gap-4">
            <div>
                <h2 className="text-3xl font-bold capitalize">
                    Additional <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Information</span>
                </h2>
                <p className="text-muted-foreground">
                    Is there anything else I should know before our meeting?
                </p>
            </div>

            <Field>
                <FieldLabel htmlFor="note">
                    Additional Notes
                    <span className="text-muted-foreground ml-1">
                        (Optional)
                    </span>
                </FieldLabel>

                <Textarea
                    id="note"
                    placeholder="Tell me about any specific requirements, questions, or details regarding our meeting..."
                    value={note ?? ""}
                    onChange={(event) => onNoteChange(event.target.value)}
                    rows={5}
                    className="resize-none min-h-50"
                />

                <p className="text-xs text-muted-foreground">
                    You can leave this field empty if you have nothing to add.
                </p>
            </Field>
        </FadeInUpDiv>
    );
};


const ReviewForm = ({
                        formData,
                        errors,
                        submitError,
                    }: {
    formData: FormValues;
    errors?: Partial<Record<keyof FormValues, string>>;
    submitError: string | null;
}) => {

    const languageLabels: Record<TalkingLanguage, string> = {
        en: "English",
        fr: "French",
        ar: "Arabic",
    };

    const formatDate = (date?: Date) => {
        if (!date) return "Not selected";

        return date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <FadeInUpDiv className="flex flex-col gap-6 [white-space:normal]">

            <div className="w-full">
                <h2 className="text-3xl font-bold capitalize">
                    Review your{" "}
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                        booking details
                    </span>
                </h2>

                <p className="text-muted-foreground">
                    Please review your information before submitting your booking request.
                </p>
            </div>

            {/* Schedule */}
            <div className="flex flex-col gap-4 rounded-lg border p-4">

                <h3 className="font-semibold text-lg">
                    Date and time
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium">
                            {formatDate(formData.bookingDate)}
                        </p>

                        {errors?.bookingDate && (
                            <p className="text-sm text-destructive">
                                {errors.bookingDate}
                            </p>
                        )}
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">Start time</p>
                        <p className="font-medium">
                            {formData.bookingTime || "Not selected"}
                        </p>

                        {errors?.bookingTime && (
                            <p className="text-sm text-destructive">
                                {errors.bookingTime}
                            </p>
                        )}
                    </div>

                </div>
            </div>

            {/* Contact information */}
            <div className="flex flex-col gap-4 rounded-lg border p-4">

                <h3 className="font-semibold text-lg">
                    Contact information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                        <p className="text-sm text-muted-foreground">Full name</p>
                        <p className="font-medium">{formData.fullName || "Not provided"}</p>

                        {errors?.fullName && (
                            <p className="text-sm text-destructive">{errors.fullName}</p>
                        )}
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">Email address</p>
                        <p className="font-medium break-all">{formData.email || "Not provided"}</p>

                        {errors?.email && (
                            <p className="text-sm text-destructive">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">Preferred language</p>
                        <p className="font-medium">
                            {languageLabels[formData.talkingLanguage]}
                        </p>

                        {errors?.talkingLanguage && (
                            <p className="text-sm text-destructive">
                                {errors.talkingLanguage}
                            </p>
                        )}
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">Country</p>
                        <p className="font-medium">
                            {formData.country || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">Company</p>
                        <p className="font-medium">
                            {formData.companyName || "Not provided"}
                        </p>
                    </div>

                </div>
            </div>

            {/* Additional notes */}
            <div className="flex flex-col gap-3 rounded-lg border p-4">

                <h3 className="font-semibold text-lg">
                    Additional information
                </h3>

                <p className="text-sm text-muted-foreground">
                    Notes
                </p>

                <p className="text-sm whitespace-pre-wrap">
                    {formData.note || "No additional notes provided."}
                </p>

            </div>

            <p className="text-sm text-muted-foreground">
                By confirming, you are submitting a booking request.
                The meeting is not confirmed until you receive a confirmation.
            </p>

            {submitError && (
                <div
                    className="rounded-lg border border-destructive/30 bg-destructive/5 p-4"
                    role="alert"
                >
                    <p className="text-sm font-medium text-destructive">
                        Unable to submit your booking
                    </p>

                    <p className="text-sm text-destructive/80 mt-1">
                        {submitError}
                    </p>
                </div>
            )}

        </FadeInUpDiv>
    );
};

const BookingSuccess = (
    {
        formData,
        onBookAgain,
        className,
    }: {
        formData:FormValues;
        onBookAgain: ()=> void;
        className?: string;
    }) => {

    const formattedDate = formData.bookingDate
        ? formData.bookingDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : "";

    return (
        <FadeInUpDiv className={`${className} w-full flex flex-col items-center gap-6 py-8 text-center`}>

            <div className="h-20 w-20 rounded-full bg-primary/10 border border-primary flex items-center justify-center">
                <Check className="h-8 w-8 text-primary" strokeWidth={3} />
            </div>

            {/* Heading */}
            <div className="flex flex-col gap-3 ">
                <h2 className="text-3xl font-bold capitalize">
                    Booking request{" "}
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                        submitted!
                    </span>
                </h2>

                <p className="text-muted-foreground">
                    Thank you for reaching out! Your booking request has been
                    successfully submitted. I'll review your details and get
                    back to you shortly.
                </p>
            </div>

            {/* Booking summary */}
            <Card>
                <CardContent className="flex flex-col gap-4 text-left">
                    <h3 className="font-semibold text-lg">
                        What's next?
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        Here's a quick summary of your requested meeting:
                    </p>

                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <CalendarDays className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Date</p>
                            <p className="font-medium">{formattedDate}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Start time</p>
                            <p className="font-medium">{formData.bookingTime}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm text-muted-foreground">Contact email</p>
                            <p className="font-medium break-all">{formData.email}</p>
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <p className="text-sm text-muted-foreground">
                            A confirmation will be sent to your email once your
                            meeting is approved.
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Button onClick={()=>{onBookAgain()}} size="xl">
                Book Another Meeting
            </Button>

            <p className="text-xs text-muted-foreground">
                Thank you for your interest. Looking forward to connecting with you!
            </p>

        </FadeInUpDiv>
    );
};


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
        <FadeInUpDiv  className={`${className} flex flex-col items-center `}>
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
        </FadeInUpDiv>
    )
}