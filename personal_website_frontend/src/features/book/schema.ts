import { z } from "zod";

export const scheduleSchema = z.object({
    bookingDate: z.date({
        error: "Please select a booking date",
    }).refine((date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
    }, "Booking date cannot be in the past"),

    bookingTime: z.string()
        .min(1, "Please select a booking time")
        .regex(
            /^([01]\d|2[0-3]):[0-5]\d$/,
            "Please select a valid time"
        ),
});


export const contactSchema = z.object({
    fullName: z.string()
        .trim()
        .min(1, "Full name is required"),

    email: z.email("Please enter a valid email address"),

    talkingLanguage: z.enum(["en", "fr", "ar"], {
        error: "Please select a language",
    }),

    companyName: z.string().optional(),
    country: z.string().optional(),
});

export const noteSchema = z.object({
    note: z.string().optional(),
});

export const formSchema = z.object({
    ...scheduleSchema.shape,
    ...contactSchema.shape,
    ...noteSchema.shape,
});

export type FormValues = z.infer<typeof formSchema>;

export type TalkingLanguage = FormValues["talkingLanguage"];