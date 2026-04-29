import * as z from "zod";

const CHALLENGE_TYPES = [
    "CLASSICO", "CRESCENTE", "DECRESCENTE", "IMPAR", "PAR", "FIXO", "FIBONACCI", "ALEATORIO"
] as const;

const NEEDS_MAX_VALUE = ["CRESCENTE", "DECRESCENTE", "IMPAR", "PAR", "FIXO", "FIBONACCI", "ALEATORIO"] as const;

export const goalSchema = z.object({

    title: z.string()
        .min(5, "O título deve ter pelo menos 5 caracteres")
        .max(25, "O título não pode exceder 25 caracteres"),

    description: z.string()
        .min(15, "A descrição dever ter pelo menos 15 caracteres")
        .max(50, "A descrição deve ter no máximo 50 caracteres"),

    targetAmount: z.preprocess(
        (val) => (val === "" ? undefined : Number(val)),
        z.number({ error: "Informe um valor numérico" })
            .positive("O valor deve ser positivo")
            .min(1, "O valor deve ser maior que zero")
    ),

    deadline: z.date({
        error: "Selecione uma data",
    }),

    challengeType: z.enum(CHALLENGE_TYPES).default("CLASSICO"),

    maxBlockValue: z.preprocess(
        (val) => (val === "" || val === undefined || val === null ? undefined : Number(val)),
        z.number().positive("O valor máximo deve ser positivo").optional()
    ),

}).superRefine((data, ctx) => {
    const needsMax = (NEEDS_MAX_VALUE as readonly string[]).includes(data.challengeType);
    if (needsMax && (data.maxBlockValue === undefined || data.maxBlockValue <= 0)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Informe o valor máximo do bloco para este tipo de caixinha.",
            path: ["maxBlockValue"],
        });
    }
});

export type GoalFormValues = z.infer<typeof goalSchema>;
