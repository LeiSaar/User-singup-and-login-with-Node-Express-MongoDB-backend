// schema is used for all users' endpoints
import {z} from 'zod';

export const createUserSchema = z.object({
    body: z.object({
        name: z.string({
            error: "Name is required",
        }),
        password: z.string({
            error: "Password is required",
        }).min(6, "Password too short - should be 6 chars minimum"),
        passwordConfirmation: z.string({
            error: "Email confirmation is required",
        }),
        email: z.email({
            error: (issue) => 
                issue.input === undefined? "Email is required" : "Not a valid email",
        }),
    }).refine((data) => data.password === data.passwordConfirmation, {
        message: "Passwords do not match",
        path: ["passwordConfirmation"]
    }), 
});

// Zod schemas exist at runtime, but TypeScript interfaces and types are compile-time constructs

export type CreateUserInput = z.infer<typeof createUserSchema>;  // z.infer extracts the Typescript type represented by a zod schema


// note: although we have created userSchema in user.models.ts, it was created with Mongoose to define database document structure, when interacting with MongoDB
// Zod schema validates incoming data, when receiving API requests, which checks user input and business validation