import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { useAddAmount } from "../../hooks/goal/useAddAmount";
import { useWithdrawAmount } from "../../hooks/goal/useWithdrawAmount";
import { useAuth } from "../../hooks/auth/useAuth";
import { toast } from "sonner";
import { generateBlocks, type Block, type ChallengeType } from "../../utils/challengeBlocks";
import { MilestoneModal } from "./MilestoneModal";

const MILESTONES = [25, 50, 75, 100] as const;
type Milestone = typeof MILESTONES[number];

function detectMilestone(prevProgress: number, newProgress: number): Milestone | null {
    for (const m of MILESTONES) {
        if (prevProgress < m && newProgress >= m) return m;
    }
    return null;
}

export const GoalSquares = ({ goal, onSaveSuccess }: any) => {

    const { execute: addAmount, loading: isAdding } = useAddAmount();
    const { execute: withdrawAmount, loading: isWithdrawing } = useWithdrawAmount();
    const { data: authData } = useAuth();
    const isLoading = isAdding || isWithdrawing;

    const [milestoneData, setMilestoneData] = useState<{ milestone: Milestone } | null>(null);

    const savedAmountFromDB: number = goal.data.savedAmount || 0;
    const targetAmount: number = goal.data.targetAmount;
    const challengeType: ChallengeType = goal.data.challengeType ?? "CLASSICO";
    const maxBlockValue: number = goal.data.maxBlockValue ?? targetAmount;
    const goalId: string = goal.data.id ?? "";

    const [steps, setSteps] = useState<Block[]>(() =>
        generateBlocks(challengeType, maxBlockValue, targetAmount, savedAmountFromDB, goalId)
    );

    const delta = steps
        .filter(s => s.isSelected)
        .reduce((acc, s) => acc + s.value, 0) - savedAmountFromDB;

    const toggleStep = (index: number) =>
    {
        const step = steps[index];
        if (!step) return;

        if (!step.isSelected) {
            const allPreviousSelected = steps.slice(0, index).every(s => s.isSelected);
            if (!allPreviousSelected) {
                toast.error("Você deve marcar os quadrados em ordem crescente.");
                return;
            }
        } else {
            const allNextUnselected = steps.slice(index + 1).every(s => !s.isSelected);
            if (!allNextUnselected) {
                toast.error("Você deve desmarcar os quadrados em ordem decrescente. Não desmarque, não perca o foco!");
                return;
            }
        }

        setSteps(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index]!, isSelected: !updated[index]!.isSelected };
            return updated;
        });
    };

    const handleSave = async (delta: number) =>
    {
        if (delta === 0) return;

        const result = delta > 0
            ? await addAmount(goal.data.id, Math.abs(delta))
            : await withdrawAmount(goal.data.id, Math.abs(delta));

        if (result.success) {
            toast.success("Meta atualizada com sucesso!");

            if (delta > 0) {
                const prevProgress = (savedAmountFromDB / targetAmount) * 100;
                const newSaved = result.data?.amount ?? savedAmountFromDB + delta;
                const newProgress = (newSaved / targetAmount) * 100;
                const hit = detectMilestone(prevProgress, newProgress);
                if (hit) setMilestoneData({ milestone: hit });
            }

            onSaveSuccess();
        } else {
            toast.error("Erro ao atualizar a meta.");
        }
    };

    return (
        <>
        <div className="p-6 pb-32 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-center w-full">
                <div className="grid grid-cols-[repeat(auto-fit,96px)] justify-center gap-3 mb-8 w-full">
                    {steps.map((step, index) => (
                        <button
                            key={step.id}
                            onClick={() => toggleStep(index)}
                            className={`
                                w-24 h-16 flex flex-col items-center justify-center rounded-lg border transition-all duration-200
                                ${step.isSelected
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 scale-[1.03]"
                                    : "border-gray-200 bg-white text-gray-400 hover:border-gray-300 hover:scale-[1.02]"
                                }
                            `}
                        >
                            <span className="text-[10px] font-bold uppercase opacity-50">R$</span>
                            <span className="text-lg font-bold text-gray-700">{step.value}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* FLOATING BAR */}
            <div className={`
                fixed bottom-0 left-0 w-full z-50 transition-all duration-300
                ${delta === 0 ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}
            `}>
                <div className="backdrop-blur-md bg-white/80 border-t shadow-lg px-6 py-4">
                    <div className="max-w-5xl mx-auto flex items-center justify-between">
                        <div className="text-sm">
                            {delta > 0 ? (
                                <>
                                    <span className="text-gray-600">Você vai guardar</span>{" "}
                                    <span className="font-bold text-lg text-emerald-600">R$ {delta.toFixed(2)}</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-gray-600">Você vai retirar</span>{" "}
                                    <span className="font-bold text-lg text-red-500">R$ {Math.abs(delta).toFixed(2)}</span>
                                </>
                            )}
                        </div>

                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button
                                    disabled={delta === 0}
                                    className={`
                                        px-8 py-2.5 rounded-lg font-semibold text-white transition-all
                                        ${delta > 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-500 hover:bg-red-600'}
                                        disabled:opacity-50
                                    `}
                                >
                                    Salvar
                                </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Confirmar alteração?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Você está prestes a{" "}
                                        <strong>{delta > 0 ? "adicionar" : "remover"}</strong>{" "}
                                        <span className="text-emerald-600 font-bold">R$ {Math.abs(delta).toFixed(2)}</span>{" "}
                                        na sua meta.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={() => handleSave(delta)}
                                        disabled={isLoading}
                                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                                    >
                                        {isLoading ? "Salvando..." : "Confirmar"}
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </div>
        </div>

        {milestoneData && (
            <MilestoneModal
                open={!!milestoneData}
                onOpenChange={(open) => { if (!open) setMilestoneData(null); }}
                userName={(authData as any)?.user?.name ?? "Campeão"}
                goalTitle={goal.data.title}
                milestone={milestoneData.milestone}
            />
        )}
        </>
    );
};
