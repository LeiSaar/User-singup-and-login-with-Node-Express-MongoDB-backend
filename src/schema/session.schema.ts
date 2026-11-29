import {z} from "zod";

export const createSessionSchema = z.object({
    body: z.object({
        email: z.string({
            error: (issue) => issue.input === undefined ? "Email is required" : "Email must be a string",
        }).pipe(z.email({error: "Invalid email address"})),

        password: z.string({
            error: (issue) => issue.input === undefined? "Password is required" : "Password must be a string"
        }).min(1, {error: "Password is required"}),

    })
})