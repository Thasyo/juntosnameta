import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileDown, Loader2, Palette, Layout, Settings2, Coins, Eye } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Field, FieldLabel, FieldError } from "../ui/field";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"; 
import { pdfConfigurationSchema, type PdfFormValues } from "../../services/validations/pdfSchema";
import { useCreateCheckout } from "../../hooks/pdf/useCreateCheckout";
import { usePreviewPDF } from "../../hooks/pdf/usePreviewPDF";
import { useEffect, useState } from "react";

interface GeneratePdfModalProps {
  goal: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GeneratePdfModal({ goal, open, onOpenChange }: GeneratePdfModalProps) {
  const { execute: generatePreview, loading: previewLoading } = usePreviewPDF();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { execute: createCheckoutPDF } = useCreateCheckout();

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
      motivationalPhrase: "Cada centavo conta para o meu objetivo!",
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

  const handlePreview = async () => {
    toast.info('Gerando Prévia do PDF. Aguarde...');
    const values = form.getValues();
    const buffer = await generatePreview(goal.id, values);

    if (buffer) {
      const blob = new Blob([buffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setPreviewUrl(url);
      toast.success('Prévia gerada com sucesso!');
    } else {
      toast.error("Não foi possível gerar a prévia do PDF.");
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const onSubmit = async (data: PdfFormValues) => {
    try {
      toast.info("Preparando seu checkout...");
      const result = await createCheckoutPDF(data);

      if (result.success) {
        toast.success(`Checkout gerado! Redirecionando...`);
        window.location.href = result.data.checkoutUrl;
      } else {
        toast.error("Ocorreu um erro ao tentar gerar o link de pagamento!");
      }
    } catch (error) {
      console.error("Erro Stripe:", error);
      toast.error("Erro ao iniciar pagamento.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`${previewUrl ? "sm:max-w-7xl" : "sm:max-w-xl"} transition-all duration-300 h-[90vh] flex flex-col p-0 overflow-hidden`}>
        
        {/* CORPO DO MODAL (FORM + PREVIEW) */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          
          {/* COLUNA ESQUERDA: FORMULÁRIO */}
          <div className={`flex flex-col h-full bg-white ${previewUrl ? "md:max-w-md border-r" : "w-full"}`}>
            
            {/* Header Interno */}
            <div className="p-6 pb-2">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Palette className="h-5 w-5 text-emerald-600" />
                  Personalize seu PDF
                </DialogTitle>
                <DialogDescription>
                  Configure o visual do seu Planner antes de gerar o arquivo.
                </DialogDescription>
              </DialogHeader>
            </div>

            {/* Área de Scroll do Form */}
            <div className="flex-1 overflow-y-auto px-6 py-2 custom-scrollbar">
              <form id="pdf-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pb-10">
                
                {/* SEÇÃO 1: CONTEÚDO */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2 sticky top-0 bg-white z-10 pt-2">
                    <Settings2 className="h-4 w-4 text-emerald-600" /> Conteúdo
                  </h3>
                  <div className="grid gap-4">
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
                      name="motivationalPhrase"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Frase Personalizada</FieldLabel>
                          <Input {...field} placeholder="Cada centavo conta..." />
                        </Field>
                      )}
                    />
                  </div>
                </div>

                {/* SEÇÃO 2: LAYOUT */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2 sticky top-0 bg-white z-10 pt-2">
                    <Layout className="h-4 w-4 text-emerald-600" /> Layout e Cores
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Controller
                      name="themeColor"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Cor do Tema</FieldLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="EMERALD">Esmeralda</SelectItem>
                              <SelectItem value="BLUE">Azul Oceano</SelectItem>
                              <SelectItem value="PINK">Rosa Pastel</SelectItem>
                              <SelectItem value="WHITEGOLD">Ouro Branco</SelectItem>
                              <SelectItem value="PURPLE">Lilás</SelectItem>
                              <SelectItem value="BLACK">Preto</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    />
                    <Controller
                      name="backgroundTexture"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Textura de Fundo</FieldLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="WHITE">Branco Liso</SelectItem>
                              <SelectItem value="GRID">Quadriculado</SelectItem>
                              <SelectItem value="DOTTED">Pontilhado</SelectItem>
                              <SelectItem value="PAPER">Papel Reciclado</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    />
                    <Controller
                      name="boxStyle"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Estilo das Caixas</FieldLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ROUNDED">Arredondado</SelectItem>
                              <SelectItem value="SQUARE">Quadrado</SelectItem>
                              <SelectItem value="MINIMALIST">Minimalista</SelectItem>
                              <SelectItem value="SHADOW">Sombreado</SelectItem>
                              <SelectItem value="CARD">Cartão</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    />
                    <Controller
                      name="orientation"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Orientação</FieldLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="VERTICAL">Vertical</SelectItem>
                              <SelectItem value="HORIZONTAL">Horizontal</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    />
                    <Controller
                      name="marginStyle"
                      control={form.control}
                      render={({ field }) => (
                        <Field>
                          <FieldLabel>Estilo da Margem</FieldLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="COMPACT">Compacto</SelectItem>
                              <SelectItem value="SPACIOUS">Espaçoso</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      )}
                    />
                  </div>
                </div>

                {/* SEÇÃO 3: UPGRADES */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2 border-b pb-2 sticky top-0 bg-white z-10 pt-2">
                    <Coins className="h-4 w-4 text-emerald-600" /> Upgrades
                  </h3>
                  <div className="grid gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    {[
                      { id: "isGamified", label: "Modo Game", price: " R$ 4,99" },
                      { id: "showSignature", label: "Inserir Assinatura", price: "FREE" },
                      { id: "showQRCode", label: "QR Code da Meta", price: "R$ 1,99" },
                      { id: "showCountdown", label: "Inserir contador", price: "FREE" },
                      { id: "removeWatermark", label: "Remover Marca D'água", price: "R$ 2,99" },
                      { id: "useDarkTheme", label: "Usar Tema Escuro", price: "FREE" },
                      { id: "isPrintOptimized", label: "Otimizar Impressão", price: "R$ 1,99" }
                    ].map((item) => (
                      <Controller
                        key={item.id}
                        name={item.id as any}
                        control={form.control}
                        render={({ field }) => (
                          <div className="flex items-center justify-between bg-white p-2 px-3 rounded-lg border shadow-sm">
                            <div className="flex items-center gap-2">
                              <Checkbox checked={field.value} onCheckedChange={field.onChange} id={item.id} />
                              <label htmlFor={item.id} className="text-sm font-medium cursor-pointer">{item.label}</label>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{item.price}</span>
                          </div>
                        )}
                      />
                    ))}
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* COLUNA DIREITA: PREVIEW (CONDICIONAL) */}
          {previewUrl && (
            <div className="flex-1 bg-slate-100 flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-3 border-b flex justify-between items-center shadow-sm px-6">
                <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase italic">Visualização do Planner</span>
                <Button variant="ghost" size="sm" className="h-8 text-xs hover:bg-red-50 hover:text-red-600" onClick={() => setPreviewUrl(null)}>Ocultar Preview</Button>
              </div>
              <div className="flex-1 bg-slate-200 p-4 overflow-hidden flex items-center justify-center">
                <div className="h-full aspect-210/297 bg-white rounded-xl shadow-2xl overflow-hidden">
                  <iframe
                    src={`${previewUrl}#toolbar=0&navpanes=0&scrollbar=0&zoom=page-width`}
                    className="w-full h-full border-none origin-center"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER FIXO */}
        <div className="flex justify-end items-center gap-3 p-4 px-6 border-t bg-slate-50/50">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button 
            type="button" 
            variant="secondary" 
            onClick={handlePreview} 
            disabled={previewLoading}
            className="hidden md:inline-flex hover:bg-slate-200"
          >
            {previewLoading ? <Loader2 className="animate-spin h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
            Visualizar
          </Button>
          <Button 
            type="submit" 
            form="pdf-form" 
            className="bg-emerald-600 hover:bg-emerald-700 min-w-35 shadow-lg shadow-emerald-200"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processando...</>
            ) : (
              <><FileDown className="mr-2 h-4 w-4" /> Comprar PDF</>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}