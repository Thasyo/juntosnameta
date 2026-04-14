import * as z from "zod";

export const pdfConfigurationSchema = z.object({
  backgroundTexture: z.enum(['WHITE', 'PAPER', 'GRID', 'DOTTED'] as const, {
    error: 'Você só pode escolher as seguintes opções: Branco, Papel, Gradeado e Pontilhado'
  }),
  boxStyle: z.enum(['SQUARE', 'ROUNDED', 'MINIMALIST', 'SHADOW', 'CARD'] as const, {
    error: 'Você só pode escolher as seguintes opções: Quadrado, Redondo, Minimalista, Sombreado e Cartão'
  }),
  marginStyle: z.enum(['COMPACT', 'SPACIOUS'] as const, {
    error: 'Você só pode escolher as seguintes opções: Compacto ou Espaçoso'
  }),
  orientation: z.enum(['VERTICAL', 'HORIZONTAL'] as const, {
    error: 'Você só pode escolher as seguintes opções: Vertical ou Horizontal'
  }),
  themeColor: z.enum(['EMERALD', 'BLUE', 'PURPLE', 'PINK', 'BLACK', 'WHITEGOLD'] as const, {
    error: 'Você só pode escolher as seguintes opções: Esmeralda, Azul, Roxo, Rosa, Preto ou Ouro Branco'
  }),
  goalId: z.uuid(),
  isGamified: z.boolean(),
  customTitle: z.string().min(2, "O título deve ter pelo menos 2 caracteres").max(25, 'O título deve ter no máximo 25 caracteres').optional(),
  motivationalPhrase: z.string().max(40, "Frase muito longa (Escreva uma frase até 40 caracteres)").optional(),
  showSignature: z.boolean(),
  removeWatermark: z.boolean(),
  showCountdown: z.boolean(),
  showQRCode: z.boolean(),
  useDarkTheme: z.boolean(),
  userPhotoUrl: z.url("Insira uma URL de imagem válida").or(z.literal("")).optional(),
  isPrintOptimized: z.boolean(),
  // Campos automáticos ou fixos (System Driven)
  pageSize: z.literal('A4'),
  iconStyle: z.literal('START'),
  layoutType: z.literal('GRID'),
  valueDisplay: z.literal('FULL'),
  showHabitTracker: z.literal(false),
  includeHistory: z.literal(false),
  includeProgress: z.literal(false),
  showMilestones: z.boolean(),
});

export type PdfFormValues = z.infer<typeof pdfConfigurationSchema>;