import {z} from "zod";

export const partialContactSchema = z.object({
    email: z.email("Valid email is required"),
    message: z.string().trim().min(1, "Message is required"),
})

export type PartialContactValues = z.infer<typeof partialContactSchema>

export const contactSchema = z.object({
    fullName: z.string().trim().min(1, "Correct full name is required"),
    email: z.email( "Valid email is required"),
    phone: z.string()
        .trim()
        .refine(
            (value) => value === "" || /^\+?[0-9\s\-()]{7,20}$/.test(value),
            "Enter a valid phone number"
        ),
    subject: z.string().trim().min(1, "Correct subject is required"),
    message: z.string().trim().min(1, "Message is required"),
})

export type ContactValues = z.infer<typeof contactSchema>