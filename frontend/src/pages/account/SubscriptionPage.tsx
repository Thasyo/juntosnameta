import { AlertTriangle, Check, CreditCard, LoaderCircle, Lock } from "lucide-react";
import { useSubscription } from "../../hooks/subscription/useSubscription";
import { useCancelSubscription } from "../../hooks/subscription/useCancelSubscription";
import { useGoalsByUserId } from "../../hooks/goal/useGoalsByUserId";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    getUserTier,
    LOCKED_ON_DOWNGRADE,
    CHALLENGE_LABELS,
    type ChallengeType,
} from "../../utils/challengeBlocks";

const statusLabel: Record<string, string> = {
    ACTIVE:    "Ativo",
    CANCELLED: "Cancelado",
    PAST_DUE:  "Pagamento Atrasado",
    INACTIVE:  "Inativo",
};

export const SubscriptionPage = () => {
    const { subscription, isLoading } = useSubscription();
    const { cancelSubscription, isLoading: isCancelling } = useCancelSubscription();
    const { goals } = useGoalsByUserId();
    const [showWarningModal, setShowWarningModal] = useState(false);

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "-";
        return new Date(dateStr).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    };

    const userTier = getUserTier(subscription ?? null);
    const typesToBeLocked = LOCKED_ON_DOWNGRADE[userTier] as ChallengeType[];
    const affectedGoals = goals.filter(g =>
        g.challengeType && typesToBeLocked.includes(g.challengeType as ChallengeType)
    );

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <LoaderCircle className="h-10 w-10 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (!subscription) {
        return (
            <div className="max-w-xl mx-auto px-6 py-20 text-center">
                <CreditCard className="h-14 w-14 mx-auto mb-4 text-slate-300" />
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Nenhuma assinatura ativa</h2>
                <p className="text-slate-500 mb-6">Assine um plano para desbloquear recursos premium.</p>
                <Link to="/pricing">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Ver Planos</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-6 py-12">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">Minha Assinatura</h1>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Plano</p>
                        <p className="text-2xl font-bold text-emerald-700">{subscription.planType}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        subscription.status === "ACTIVE"    ? "bg-emerald-100 text-emerald-700" :
                        subscription.status === "CANCELLED" ? "bg-red-100 text-red-600" :
                        "bg-yellow-100 text-yellow-700"
                    }`}>
                        {statusLabel[subscription.status] ?? subscription.status}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-slate-400 mb-1">Próxima cobrança</p>
                        <p className="font-medium text-slate-800">{formatDate(subscription.currentPeriodEnd)}</p>
                    </div>
                    {subscription.cancelledAt && (
                        <div>
                            <p className="text-slate-400 mb-1">Cancelado em</p>
                            <p className="font-medium text-slate-800">{formatDate(subscription.cancelledAt)}</p>
                        </div>
                    )}
                </div>
            </div>

            {subscription.status === "ACTIVE" && (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                    <div className="flex items-start gap-3 mb-4">
                        <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-semibold text-red-800 mb-1">Cancelar assinatura</h3>
                            <p className="text-sm text-red-600">
                                Ao cancelar, você perderá acesso aos recursos premium ao fim do período atual.
                            </p>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        className="border-red-300 text-red-600 hover:bg-red-100"
                        onClick={() => setShowWarningModal(true)}
                    >
                        Cancelar assinatura
                    </Button>
                </div>
            )}

            {subscription.status !== "ACTIVE" && (
                <Link to="/pricing">
                    <Button className="bg-emerald-600 hover:bg-emerald-700 w-full">
                        <Check className="h-4 w-4 mr-2" /> Reativar ou Trocar de Plano
                    </Button>
                </Link>
            )}

            {/* Modal de aviso antes do cancelamento */}
            {showWarningModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-red-100 rounded-full">
                                <AlertTriangle className="h-6 w-6 text-red-600" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Atenção antes de cancelar
                            </h2>
                        </div>

                        <p className="text-sm text-slate-600 mb-4">
                            Ao cancelar o plano <strong>{subscription.planType}</strong>, algumas das
                            suas caixinhas serão <strong>bloqueadas</strong> por usarem tipos
                            exclusivos do seu plano atual.
                        </p>

                        {affectedGoals.length > 0 ? (
                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">
                                <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-3">
                                    Caixinhas que serão bloqueadas
                                </p>
                                <ul className="space-y-2">
                                    {affectedGoals.map(goal => (
                                        <li key={goal.id} className="flex items-center justify-between text-sm">
                                            <span className="flex items-center gap-2 text-slate-700 font-medium">
                                                <Lock className="h-3.5 w-3.5 text-amber-500" />
                                                {goal.title}
                                            </span>
                                            <span className="text-xs text-amber-600 font-medium bg-amber-100 px-2 py-0.5 rounded-full">
                                                {CHALLENGE_LABELS[goal.challengeType as ChallengeType]}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-xs text-amber-600 mt-3">
                                    Você poderá desbloqueá-las reativando um plano compatível.
                                </p>
                            </div>
                        ) : (
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
                                <p className="text-sm text-slate-500">
                                    Você não possui caixinhas com tipos exclusivos do seu plano atual.
                                    O cancelamento não afetará nenhuma meta existente.
                                </p>
                            </div>
                        )}

                        <div className="flex flex-col gap-2">
                            <Button
                                className="w-full bg-red-600 hover:bg-red-700"
                                onClick={() => { cancelSubscription(); setShowWarningModal(false); }}
                                disabled={isCancelling}
                            >
                                {isCancelling
                                    ? <LoaderCircle className="h-4 w-4 animate-spin" />
                                    : "Confirmar cancelamento"}
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => setShowWarningModal(false)}
                            >
                                Manter assinatura
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
