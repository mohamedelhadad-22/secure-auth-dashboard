// "username": "mohamed",
// "email": "mohamed1@gmail.com",
// "password": "test@123"
import z from "zod";

export const RegisterSchema = z.object({
  username: z.string().min(1, "this Field Is Required"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(20, "Password must be at most 20 characters long"),
});

export type RegisterSchemaForm = z.infer<typeof RegisterSchema>;
