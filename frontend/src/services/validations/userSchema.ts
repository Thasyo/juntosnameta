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
        .regex(/[A-Z]/, "Deve conter ao menos uma letra maiúscula")
        .regex(/[0-9]/, "Deve conter ao menos um número")
});

export const updateUserSchema = z.object({
    name: z
        .string()
        .min(1, 'Este campo é obrigatório')
        .max(50, "Seu nome deve ter no máximo 50 caracteres"),
    email: z
        .email("Digite um email válido"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Insira um e-mail válido"),
});

export const resetPasswordSchema = z.object({
  newPassword: z.string().min(8, "A senha deve ter no mínimo 6 caracteres")
    .max(50, 'Sua senha deve ter no máximo 50 caracteres')
    .regex(/[A-Z]/, "Deve conter ao menos uma letra maiúscula")
    .regex(/[0-9]/, "Deve conter ao menos um número"),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

export type LoginFormValues = z.infer<typeof loginUserSchema>;
export type RegisterFormValues = z.infer<typeof registerUserSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;