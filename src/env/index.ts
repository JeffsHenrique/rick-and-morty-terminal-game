import z from "zod";

const envSchema = z.object({
    NEXT_PUBLIC_OPENROUTER_API_KEY: z.string(),
    NEXT_PUBLIC_OPENROUTER_BASEURL: z.string(),
    NEXT_PUBLIC_OPENROUTER_MODELS: z.string(),
    NEXT_PUBLIC_OPENROUTER_API_KEY_2: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_MODELS_2: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_API_KEY_3: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_MODELS_3: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_API_KEY_4: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_MODELS_4: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_API_KEY_5: z.string().optional(),
    NEXT_PUBLIC_OPENROUTER_MODELS_5: z.string().optional(),
})

const parsedEnv = envSchema.safeParse({
    NEXT_PUBLIC_OPENROUTER_API_KEY: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY,
    NEXT_PUBLIC_OPENROUTER_BASEURL: process.env.NEXT_PUBLIC_OPENROUTER_BASEURL,
    NEXT_PUBLIC_OPENROUTER_MODELS: process.env.NEXT_PUBLIC_OPENROUTER_MODELS,
    NEXT_PUBLIC_OPENROUTER_API_KEY_2: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY_2,
    NEXT_PUBLIC_OPENROUTER_MODELS_2: process.env.NEXT_PUBLIC_OPENROUTER_MODELS_2,
    NEXT_PUBLIC_OPENROUTER_API_KEY_3: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY_3,
    NEXT_PUBLIC_OPENROUTER_MODELS_3: process.env.NEXT_PUBLIC_OPENROUTER_MODELS_3,
    NEXT_PUBLIC_OPENROUTER_API_KEY_4: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY_4,
    NEXT_PUBLIC_OPENROUTER_MODELS_4: process.env.NEXT_PUBLIC_OPENROUTER_MODELS_4,
    NEXT_PUBLIC_OPENROUTER_API_KEY_5: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY_5,
    NEXT_PUBLIC_OPENROUTER_MODELS_5: process.env.NEXT_PUBLIC_OPENROUTER_MODELS_5,
})

if (!parsedEnv.success) {
    console.error("Invalid environment variables", z.treeifyError(parsedEnv.error))

    throw new Error('Invalid environment variables')
}

export const env = parsedEnv.data