import { z } from "zod";

const envSchema = z.object({
    VITE_API_BASE_URL: z.url().default("http://localhost:1706"),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
    console.error(
        "❌ Invalid environment variables:",
        JSON.stringify(parsed.error.issues, null, 4),
    );
    throw new Error("Invalid environment variables");
}

export const env = parsed.data;
