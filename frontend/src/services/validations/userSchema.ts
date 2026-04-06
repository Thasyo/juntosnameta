import * as z from "zod";

export const loginUserSchema = z.object({
    email: z
        .email("Digite um email válido"),
    password: z
        .string()
        .min(6, 'Sua senha deve ter pelo menos 6 caracteres')
        .max(50, 'Sua senha deve ter no máximo 50 caracteres')
});

export const registerUserSchema = z.object({
    name: z
        .string()
        .min(1, 'Este campo é obrigatório')
        .max(50, "Seu nome deve ter no máximo 50 caracteres"),
    email: z
        .email("Digite um email válido"),
    password: z
        .string()
        .min(6, 'Sua senha deve ter pelo menos 6 caracteres')
        .max(50, 'Sua senha deve ter no máximo 50 caracteres')
});

export const updateUserSchema = z.object({
    name: z
        .string()
        .min(1, 'Este campo é obrigatório')
        .max(50, "Seu nome deve ter no máximo 50 caracteres"),
    email: z
        .email("Digite um email válido"),
});

export type LoginFormValues = z.infer<typeof loginUserSchema>;
export type RegisterFormValues = z.infer<typeof registerUserSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>;