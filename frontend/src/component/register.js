<<<<<<< HEAD
import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Nmae must contain 3 letter"),
    email: z.string().email("enter a valid email"),
    password: z.string().min(8,"password should be a minimum of 8 char"),
    age: z.coerce.number().min(18,"age should be 18"),
=======
import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Nmae must contain 3 letter"),
    email: z.string().email("enter a valid email"),
    password: z.string().min(8,"password should be a minimum of 8 char"),
    age: z.coerce.number().min(18,"age should be 18"),
>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
})