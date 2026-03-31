import * as z from "zod";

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

  userID: z.uuid("Formato UUID inválido")

});

export type GoalFormValues = z.infer<typeof goalSchema>;