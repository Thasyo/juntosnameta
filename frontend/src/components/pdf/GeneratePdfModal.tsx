import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileDown, Loader2, Palette, Layout, Settings2, Coins } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Field, FieldLabel, FieldError } from "../ui/field";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"; 
import { pdfConfigurationSchema, type PdfFormValues } from "../../services/validations/pdfSchema";
import { useCreateCheckout } from "../../hooks/pdf/useCreateCheckout";

interface GeneratePdfModalProps {
  goal: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GeneratePdfModal({ goal, open, onOpenChange }: GeneratePdfModalProps)
{
    const { execute: createCheckoutPDF, loading } = useCreateCheckout();

    const form = useForm<PdfFormValues>({
        resolver: zodResolver(pdfConfigurationSchema),
        defaultValues: {
            goalId: goal.id,
            backgroundTexture: 'WHITE',
            boxStyle: 'ROUNDED',
            marginStyle: 'COMPACT',
            orientation: 'HORIZONTAL',
            themeColor: 'EMERALD',
            pageSize: 'A4',
            isGamified: false,
            customTitle: `${goal.title}`,
            motivationalPhrase: "",
            showSignature: true,
            removeWatermark: true,
            showCountdown: true,
            showQRCode: true,
            useDarkTheme: false,
            userPhotoUrl: "",
            isPrintOptimized: true,
            showMilestones: true,
            iconStyle: 'START',
            layoutType: 'GRID',
            valueDisplay: 'FULL',
            showHabitTracker: false,
            includeHistory: false,
            includeProgress: false,
        },
    });

    const onSubmit = async (data: PdfFormValues) =>
    {
        try
        {
            toast.info("Preparando seu checkout...");

            const result = await createCheckoutPDF(data);

            if(result.success){
                toast.success(`Checkout gerado! Redirecionando...`);
                window.location.href = result.data.checkoutUrl;
            }else{
                toast.error("Ocorreu um erro ao tentar gerar o link de pagamento! Tente novamente.");
            }

        } catch (error) {
            console.error("Erro Stripe:", error);
            toast.error("Erro ao iniciar pagamento. Tente novamente.");
        }
    };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-150 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-emerald-600" />
            Personalizar seu PDF
          </DialogTitle>
          <DialogDescription>
            Configure o visual do seu planner antes de gerar o arquivo.
          </DialogDescription>
        </DialogHeader>

        <form id="pdf-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
          
          {/* SEÇÃO 1: TEXTO E IDENTIDADE */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2">
               <Settings2 className="h-4 w-4 text-emerald-600" /> Conteúdo
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <Controller
                name="customTitle"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Título Customizado</FieldLabel>
                    <Input {...field} />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Controller
                name="userPhotoUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>URL da Foto da Meta (Opcional)</FieldLabel>
                    <Input {...field} placeholder="https://imagem.com/foto.jpg" />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Controller
                name="motivationalPhrase"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Frase Personalizada</FieldLabel>
                    <Input {...field} placeholder="Cada centavo conta para os meus objetivos!" />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </div>
          </div>

          {/* SEÇÃO 2: ESTILO VISUAL */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2">
               <Layout className="h-4 w-4 text-emerald-600" /> Layout e Cores
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="themeColor"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Cor do Tema</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger data-invalid={fieldState.invalid}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EMERALD">Esmeralda</SelectItem>
                        <SelectItem value="BLUE">Azul Oceano</SelectItem>
                        <SelectItem value="PINK">Rosa Pastel</SelectItem>
                        <SelectItem value="WHITEGOLD">Ouro Branco</SelectItem>
                        <SelectItem value="PURPLE">Lilás</SelectItem>
                        <SelectItem value="BLACK">Preto</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              
              <Controller
                name="backgroundTexture"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Textura de Fundo</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger data-invalid={fieldState.invalid}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="WHITE">Branco Liso</SelectItem>
                        <SelectItem value="GRID">Grade (Quadriculado)</SelectItem>
                        <SelectItem value="DOTTED">Pontilhado</SelectItem>
                        <SelectItem value="PAPER">Papel Reciclado</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="boxStyle"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Estilo das Caixinhas</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger data-invalid={fieldState.invalid}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ROUNDED">Arredondado</SelectItem>
                        <SelectItem value="SQUARE">Quadrado</SelectItem>
                        <SelectItem value="MINIMALIST">Minimalista</SelectItem>
                        <SelectItem value="SHADOW">Sombreado</SelectItem>
                        <SelectItem value="CARD">Cartão</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="marginStyle"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Estilo da Margem</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger data-invalid={fieldState.invalid}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="COMPACT">Compacto</SelectItem>
                        <SelectItem value="SPACIOUS">Espaçoso</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="orientation"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Orientação do PDF</FieldLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger data-invalid={fieldState.invalid}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="VERTICAL">Vertical</SelectItem>
                        <SelectItem value="HORIZONTAL">Horizontal</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </div>
          </div>

          {/* SEÇÃO 3: OPÇÕES (BOOLEANS) */}
          <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2">
               <Coins className="h-4 w-4 text-emerald-600" /> Upgrades
          </h3>
          <div className="grid grid-cols-1 gap-4 p-4 bg-slate-50 rounded-lg">
            <Controller
              name="isGamified"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="isGamified" />
                        <label htmlFor="isGamified" className="text-sm font-medium">Modo Game: R$ 4,99</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
            <Controller
              name="showQRCode"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="qrcode" />
                        <label htmlFor="showQRCode" className="text-sm font-medium">QR Code da Meta: R$ 1,99</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
            <Controller
              name="removeWatermark"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="removeWatermark" />
                        <label htmlFor="removeWatermark" className="text-sm font-medium">Remover marca D'Água: R$ 2,99</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
            <Controller
              name="showSignature"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="showSignature" />
                        <label htmlFor="showSignature" className="text-sm font-medium">Assinatura de Compromisso: Grátis</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
            <Controller
              name="showCountdown"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="showCountdown" />
                        <label htmlFor="showCountdown" className="text-sm font-medium">Contagem Regressiva: Grátis</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
            <Controller
              name="useDarkTheme"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="useDarkTheme" />
                        <label htmlFor="useDarkTheme" className="text-sm font-medium">Tema Escuro: Grátis</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </> 
              )}
            />
            <Controller
              name="isPrintOptimized"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                    <div className="flex items-center gap-2">
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} id="isPrintOptimized" />
                        <label htmlFor="isPrintOptimized" className="text-sm font-medium">Otimizar para Impressão: R$ 0,99</label>
                    </div>
                    {fieldState.invalid && (<span className="text-[10px] text-destructive font-medium">{fieldState.error?.message}</span>)}
                </>
              )}
            />
          </div>
            <div className="flex justify-end gap-3 mt-4 border-t pt-4">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Cancelar
                </Button>
                <Button 
                    type="submit" 
                    form="pdf-form" 
                    className="bg-emerald-600 hover:bg-emerald-700"
                    disabled={form.formState.isSubmitting}
                >
                    {form.formState.isSubmitting ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Gerando...</>
                    ) : (
                    <><FileDown className="mr-2 h-4 w-4" /> Gerar PDF</>
                    )}
                </Button>
            </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}