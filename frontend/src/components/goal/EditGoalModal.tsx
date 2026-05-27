import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar as CalendarIcon, Lock, Loader2 } from "lucide-react"
import { cn } from "../../utils/cn"
import { Calendar } from "../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { useUpdateGoal } from "../../hooks/goal/useUpdateGoal"
import { useAuth } from "../../hooks/auth/useAuth"
import { useNavigate } from "react-router-dom"
import { goalService } from "../../services/goal/goal.service"

import { Button } from "../ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { InputGroup, InputGroupAddon, InputGroupText } from "../ui/input-group"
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

interface EditGoalModalProps {
    goalId: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    refetch: () => void;
}

export function EditGoalModal({ goalId, open, onOpenChange, refetch }: EditGoalModalProps) {
    const { execute: updateGoal } = useUpdateGoal();
    const { data: authData } = useAuth();
    const navigate = useNavigate();
    const userTier = useEffectiveTier();

    const [fetchLoading, setFetchLoading] = React.useState(false);
    const [createdAt, setCreatedAt] = React.useState<string>("");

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

    React.useEffect(() => {
        if (!open) return;

        setFetchLoading(true);
        goalService.getGoalById(goalId)
            .then((response: any) => {
                const goal = response.data;
                setCreatedAt(goal.createdAt);
                form.reset({
                    title: goal.title,
                    description: goal.description,
                    targetAmount: goal.targetAmount,
                    deadline: new Date(goal.deadline),
                    challengeType: goal.challengeType ?? "CLASSICO",
                    maxBlockValue: goal.maxBlockValue ?? undefined,
                });
            })
            .catch(() => toast.error("Erro ao carregar dados da meta."))
            .finally(() => setFetchLoading(false));
    }, [open, goalId]);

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
                        onClick: () => { onOpenChange(false); navigate("/pricing"); }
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

    const onSubmit = async (data: z.infer<typeof goalSchema>) => {
        try {
            const userID = (authData as any)?.user?.id;
            if (!userID) {
                toast.error("Sessão inválida. Faça login novamente.");
                return;
            }

            const payload = {
                id: goalId,
                title: data.title,
                description: data.description,
                targetAmount: data.targetAmount,
                deadline: new Date(data.deadline).toISOString(),
                userID,
                challengeType: data.challengeType,
                ...(data.maxBlockValue != null && { maxBlockValue: data.maxBlockValue }),
                createdAt,
                updatedAt: new Date().toISOString(),
            };

            await updateGoal(goalId, payload);
            toast.success("Meta atualizada com sucesso.");
            onOpenChange(false);
            refetch();
        } catch {
            toast.error("Erro ao atualizar meta.");
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Editar Meta</DialogTitle>
                </DialogHeader>

                <DialogDescription>
                    Atualize as informações da sua meta.
                </DialogDescription>

                {fetchLoading ? (
                    <div className="flex justify-center items-center py-10">
                        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
                    </div>
                ) : (
                    <>
                        <form id="edit-goal-form" onSubmit={form.handleSubmit(onSubmit)}>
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
                                                onClick={() => { onOpenChange(false); navigate("/pricing"); }}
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
                                                onClick={() => { onOpenChange(false); navigate("/pricing"); }}
                                                className="text-emerald-600 underline font-medium"
                                            >
                                                Premium
                                            </button>.
                                        </p>
                                    )}
                                </Field>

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
                                onClick={() => onOpenChange(false)}
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                form="edit-goal-form"
                                className="bg-[#00a34c] hover:bg-[#008a40]"
                                disabled={form.formState.isSubmitting}
                            >
                                {form.formState.isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Salvando...
                                    </>
                                ) : (
                                    "Salvar alterações"
                                )}
                            </Button>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
