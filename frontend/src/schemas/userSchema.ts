import { z } from "zod"

export const userSchema = z.object({
    firstName: z.string().min(1, "First name is required").min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(1, "Last name is required").min(2, "Last name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    age: z.coerce.number().min(18, "Must be at least 18 years old").max(100, "Must be less than 100 years old"),
    gender: z.enum(["male", "female", "other"], {
        message: "Please select a gender",
    }),
})

export type UserFormData = z.infer<typeof userSchema>
