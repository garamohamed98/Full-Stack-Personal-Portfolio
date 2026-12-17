import {ZodError} from "zod";

export { cn } from "cn"

export function getFormErrors<T extends Record<string, unknown>>(
    error: ZodError
): Partial<Record<keyof T, string>> {
    const errors: Partial<Record<keyof T, string>> = {};

    error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof T;

        if (field) {
            errors[field] ??= issue.message;
        }
    });

    return errors;
}