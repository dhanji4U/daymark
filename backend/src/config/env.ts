import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]),
    APP_NAME: z.string(),
    PORT: z.coerce.number().int().positive(),
    DATABASE_URL: z.string(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("Invalid environment variables:", parsed.error.issues);
    throw new Error("Invalid environment variables. Check the errors above.");
}

export const env = parsed.data;

export type Env = z.infer<typeof envSchema>;