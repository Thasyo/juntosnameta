import { Trash2, Target, ArrowRight, FileDown, Lock, Pencil } from "lucide-react";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Link } from "react-router-dom";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { useDeleteGoal } from "../../hooks/goal/useDeleteGoal";
import { useEffectiveTier } from "../../hooks/useEffectiveTier";
import { toast } from "sonner";
import { useState } from "react";
import { GeneratePdfModal } from "../pdf/GeneratePdfModal";
import { EditGoalModal } from "./EditGoalModal";
import {
    canUseChallengeType,
    CHALLENGE_LABELS,
    type ChallengeType,
} from "../../utils/challengeBlocks";

export const GoalCard = ({ goal, onDeleteSuccess }: any) =>
{
    const { execute: deleteGoal, loading } = useDeleteGoal();
    const userTier = useEffectiveTier();
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const challengeType = (goal.challengeType ?? "CLASSICO") as ChallengeType;
    const isLocked = !canUseChallengeType(userTier, challengeType);

    const handleDelete = async () =>
    {
        const result = await deleteGoal(goal.id);
        if (result.data.success) {
            toast.success("Meta deletada com sucesso!");
            onDeleteSuccess();
        } else {
            toast.error("Erro ao deletar a meta!");
        }
    };

    return (
        <div className={`group p-7 border rounded-2xl shadow-sm bg-card text-card-foreground w-full max-w-100 transition-all hover:shadow-md shadow-green-200 ${isLocked ? "opacity-75" : ""}`}>
            <div className="flex justify-between items-start mb-2 gap-7">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900">{goal.title}</h2>
                    {isLocked && (
                        <span title={`Requer plano superior`} className="flex items-center gap-1 bg-slate-100 text-slate-500 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                            <Lock className="h-3 w-3" />
                            {CHALLENGE_LABELS[challengeType]}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-emerald-600 h-8 w-8"
                        onClick={() => setIsEditModalOpen(true)}
                    >
                        <Pencil className="h-4 w-4" />
                    </Button>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive h-8 w-8">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirmar Exclusão?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Você está prestes excluir sua meta. Deseja continuar?
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel className="hover:text-[#00a36d]">Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => handleDelete()}
                                disabled={loading}
                                className="hover:bg-red-600 text-white border-none"
                            >
                                {loading ? "Deletando..." : "Excluir"}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    <span>R$ {goal.targetAmount.toLocaleString("pt-BR")}</span>
                </div>
            </div>

            <div className="flex justify-between items-end mb-2 gap-7">
                <span className="text-sm font-medium text-slate-600">Guardado</span>
                <span className="text-lg font-bold text-emerald-600">
                    R$ {goal.savedAmount.toLocaleString("pt-BR")}
                </span>
            </div>

            <div className="space-y-4">
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <Progress style={{ width: `${goal.progress}%` }} className="bg-emerald-500 h-full rounded-full transition-all duration-500" />
                </div>

                <div className="flex justify-between items-center gap-6">
                    <Link to={`/goals/${goal.id}`}>
                        <Button
                            variant="link"
                            className="p-0 h-auto text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-2"
                        >
                            {isLocked ? (
                                <><Lock className="h-4 w-4" /> Ver caixinha</>
                            ) : (
                                <>Ver tabela <ArrowRight className="h-4 w-4" /></>
                            )}
                        </Button>
                    </Link>
                    <Button
                        variant="default"
                        onClick={() => setIsPdfModalOpen(true)}
                        className="px-4 h-9 bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2 shadow-sm transition-all active:scale-95"
                    >
                        <FileDown className="h-4 w-4" />
                        Gerar PDF
                    </Button>
                </div>
            </div>

            <GeneratePdfModal
                goal={goal}
                open={isPdfModalOpen}
                onOpenChange={setIsPdfModalOpen}
            />

            <EditGoalModal
                goalId={goal.id}
                open={isEditModalOpen}
                onOpenChange={setIsEditModalOpen}
                refetch={onDeleteSuccess}
            />
        </div>
    );
};
