import { useParams, Link } from "react-router-dom";
import { LoaderCircle, Lock } from "lucide-react";
import { useGoalById } from "../../hooks/goal/useGoalById";
import { useEffectiveTier } from "../../hooks/useEffectiveTier";
import { GoalHeader } from "../../components/goal/GoalHeader";
import { ProgressBar } from "../../components/goal/ProgressBar";
import { GoalSquares } from "../../components/goal/GoalSquares";
import { Button } from "../../components/ui/button";
import {
    canUseChallengeType,
    TYPE_REQUIRED_PLAN,
    CHALLENGE_LABELS,
    type ChallengeType,
} from "../../utils/challengeBlocks";

export const GoalDetails = () =>
{
    const { id } = useParams();
    const { goal, loading, refetch } = useGoalById(id as string);
    const userTier = useEffectiveTier();

    if (loading) {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <div className="flex flex-col items-center gap-4">
                    <LoaderCircle className="h-12 w-12 animate-spin text-emerald-600" />
                    <p className="text-sm font-medium text-emerald-900 animate-pulse">
                        Carregando detalhes da meta...
                    </p>
                </div>
            </div>
        );
    }

    if (!goal) {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <p className="text-sm font-medium text-emerald-900 animate-pulse">
                    Ocorreu um erro ao tentar buscar informações da meta.
                </p>
            </div>
        );
    }

    const goalData = (goal as any).data;
    const challengeType = (goalData?.challengeType ?? "CLASSICO") as ChallengeType;
    const isLocked = !canUseChallengeType(userTier, challengeType);
    const requiredPlan = TYPE_REQUIRED_PLAN[challengeType];

    return (
        <div className="flex flex-col justify-center w-full h-full">
            <div className="p-6 space-y-6">
                <GoalHeader goal={goal} />
                <ProgressBar goal={goal} />

                {isLocked ? (
                    <div className="p-10 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-4 text-center">
                        <div className="p-4 bg-slate-100 rounded-full">
                            <Lock className="h-10 w-10 text-slate-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                Caixinha bloqueada
                            </h3>
                            <p className="text-sm text-slate-500 max-w-xs">
                                Este tipo de caixinha{" "}
                                <strong>({CHALLENGE_LABELS[challengeType]})</strong> requer o plano{" "}
                                <strong className={requiredPlan === "PREMIUM" ? "text-amber-600" : "text-blue-600"}>
                                    {requiredPlan}
                                </strong>{" "}
                                ou superior. Faça upgrade para continuar usando esta meta.
                            </p>
                        </div>
                        <Link to="/pricing">
                            <Button className="bg-emerald-600 hover:bg-emerald-700 mt-2">
                                Ver planos
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <GoalSquares goal={goal} onSaveSuccess={refetch} />
                )}
            </div>
        </div>
    );
};
