import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar as CalendarIcon, Lock } from "lucide-react"
import { cn } from "../../utils/cn"
import { Calendar } from "../ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { Loader2, DiamondPlus } from "lucide-react"
import { useCreateGoal } from "../../hooks/goal/useCreateGoal"
import { useNavigate } from "react-router-dom"

import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../ui/field"
import { Input } from "../ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
} from "../ui/input-group"
import { goalSchema, type GoalFormValues } from "../../services/validations/goalSchema"
import {
    CHALLENGE_LABELS,
    CHALLENGE_DESCRIPTIONS,
    TYPE_REQUIRED_PLAN,
    canUseChallengeType,
    type ChallengeType,
    type PlanTier,
} from "../../utils/challengeBlocks"
import { useEffectiveTier } from "../../hooks/useEffectiveTier"

const PLAN_BADGE_COLOR: Record<PlanTier, string> = {
    FREE:    "",
    PRO:     "bg-blue-100 text-blue-700",
    PREMIUM: "bg-amber-100 text-amber-700",
};

const CHALLENGE_TYPES: ChallengeType[] = [
    "CLASSICO", "CRESCENTE", "DECRESCENTE",
    "IMPAR", "PAR",
    "FIXO", "FIBONACCI", "ALEATORIO",
];

const NEEDS_MAX_VALUE: ChallengeType[] = [
    "CRESCENTE", "DECRESCENTE", "IMPAR", "PAR", "FIXO", "FIBONACCI", "ALEATORIO"
];

export function CreateGoalModal({ refetch }: { refetch: () => void })
{
    const [open, setOpen] = React.useState(false);
    const { execute: createGoal } = useCreateGoal();
    const navigate = useNavigate();

    const userTier = useEffectiveTier();

    const form = useForm<GoalFormValues>({
        resolver: zodResolver(goalSchema) as any,
        defaultValues: {
            title: "",
            description: "",
            targetAmount: 0,
            deadline: undefined,
            challengeType: "CLASSICO",
            maxBlockValue: undefined,
        },
    });

    const selectedType = (form.watch("challengeType") as ChallengeType) ?? "CLASSICO";
    const needsMaxValue = NEEDS_MAX_VALUE.includes(selectedType);

    const handleTypeClick = (type: ChallengeType) => {
        const required = TYPE_REQUIRED_PLAN[type];
        if (!canUseChallengeType(userTier, type)) {
            toast.error(
                `Este tipo é exclusivo do plano ${required}. Faça upgrade para desbloquear!`,
                {
                    action: {
                        label: "Ver planos",
                        onClick: () => { setOpen(false); navigate("/pricing"); }
                    }
                }
            );
            return;
        }
        form.setValue("challengeType", type);
        if (!NEEDS_MAX_VALUE.includes(type)) {
            form.setValue("maxBlockValue", undefined);
        }
    };

    const onSubmit = async (data: z.infer<typeof goalSchema>) =>
    {
        try {
            const payload = {
                ...data,
                deadline: new Date(data.deadline).toISOString(),
            };
            const result = await createGoal(payload);
            if (result.success) toast.success("Meta criada com sucesso.");
            form.reset();
            setOpen(false);
            refetch();
        } catch (error) {
            toast.error("Erro ao criar meta.");
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-green-600 text-white p-2 flex justify-center items-center hover:shadow-green-200 shadow-2xs hover:bg-green-700">
                    <DiamondPlus />
                    Nova Meta
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Criar Nova Meta</DialogTitle>
                </DialogHeader>

                <DialogDescription>
                    Dê o primeiro passo para conquistar os seus sonhos!
                </DialogDescription>

                <form id="create-goal-form" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="title"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>O que você quer conquistar?</FieldLabel>
                                    <Input {...field} placeholder="Ex: Reserva de Emergência" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        <Controller
                            name="description"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Descrição</FieldLabel>
                                    <Input {...field} placeholder="Detalhe seu objetivo..." />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        <Controller
                            name="targetAmount"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Valor Alvo</FieldLabel>
                                    <InputGroup>
                                        <InputGroupAddon className="mr-2">
                                            <InputGroupText>R$</InputGroupText>
                                        </InputGroupAddon>
                                        <Input
                                            {...field}
                                            type="number"
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </InputGroup>
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* Tipo de Caixinha */}
                        <Field>
                            <FieldLabel>Tipo de Caixinha</FieldLabel>
                            <div className="grid grid-cols-2 gap-2">
                                {CHALLENGE_TYPES.map(type => {
                                    const required = TYPE_REQUIRED_PLAN[type];
                                    const locked = !canUseChallengeType(userTier, type);
                                    const isSelected = selectedType === type;

                                    return (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => handleTypeClick(type)}
                                            className={`
                                                relative text-left px-3 py-2 rounded-lg border text-sm transition-all
                                                ${locked
                                                    ? "border-slate-200 bg-slate-50 text-slate-400 cursor-pointer"
                                                    : isSelected
                                                        ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold"
                                                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                                                }
                                            `}
                                        >
                                            <span className="flex items-center justify-between gap-1">
                                                <span className="font-medium">{CHALLENGE_LABELS[type]}</span>
                                                {locked && (
                                                    <span className="flex items-center gap-1">
                                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${PLAN_BADGE_COLOR[required]}`}>
                                                            {required}
                                                        </span>
                                                        <Lock className="h-3 w-3 text-slate-400" />
                                                    </span>
                                                )}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {selectedType && canUseChallengeType(userTier, selectedType) && (
                                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                    {CHALLENGE_DESCRIPTIONS[selectedType]}
                                </p>
                            )}

                            {userTier === "FREE" && (
                                <p className="text-xs text-slate-400 mt-2">
                                    🔒 Mais tipos disponíveis nos planos{" "}
                                    <button
                                        type="button"
                                        onClick={() => { setOpen(false); navigate("/pricing"); }}
                                        className="text-emerald-600 underline font-medium"
                                    >
                                        Pro e Premium
                                    </button>.
                                </p>
                            )}
                            {userTier === "PRO" && (
                                <p className="text-xs text-slate-400 mt-2">
                                    🔒 Mais tipos no plano{" "}
                                    <button
                                        type="button"
                                        onClick={() => { setOpen(false); navigate("/pricing"); }}
                                        className="text-emerald-600 underline font-medium"
                                    >
                                        Premium
                                    </button>.
                                </p>
                            )}
                        </Field>

                        {/* Valor máximo do bloco */}
                        {needsMaxValue && canUseChallengeType(userTier, selectedType) && (
                            <Controller
                                name="maxBlockValue"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel>Valor máximo do bloco</FieldLabel>
                                        <InputGroup>
                                            <InputGroupAddon className="mr-2">
                                                <InputGroupText>R$</InputGroupText>
                                            </InputGroupAddon>
                                            <Input
                                                {...field}
                                                type="number"
                                                min={1}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                                placeholder="Ex: 20"
                                            />
                                        </InputGroup>
                                        <FieldDescription>
                                            {selectedType === "FIXO"
                                                ? "Cada bloco valerá exatamente este valor."
                                                : "Os blocos vão de 1 até este valor, depois reiniciam."}
                                        </FieldDescription>
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                        )}

                        <Controller
                            name="deadline"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Prazo Final</FieldLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal",
                                                    !field.value && "text-muted-foreground",
                                                    fieldState.invalid && "border-destructive"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {field.value ? format(field.value, "PPP", { locale: ptBR }) : <span>Selecione uma data</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                                locale={ptBR}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FieldDescription>Quando você pretende atingir essa meta?</FieldDescription>
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>

                <div className="flex justify-end gap-3 mt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => { form.reset(); setOpen(false); }}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        form="create-goal-form"
                        className="bg-[#00a34c] hover:bg-[#008a40]"
                        disabled={form.formState.isSubmitting}
                    >
                        {form.formState.isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Salvando...
                            </>
                        ) : (
                            "Criar Meta"
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
