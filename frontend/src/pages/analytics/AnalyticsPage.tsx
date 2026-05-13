import { LoaderCircle, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../../hooks/auth/useAuth";
import { useGoalAnalytics } from "../../hooks/goal/useGoalAnalytics";
import { useEffectiveTier } from "../../hooks/useEffectiveTier";
import {
    EvolutionChart,
    OverallProgress,
    DistributionChart,
    ProgressComparison,
    RecentTransactions,
} from "../../components/goal/DashboardAnalytics";

function LockedChart({ children }: { children: ReactNode }) {
    return (
        <div className="relative rounded-2xl overflow-hidden">
            <div className="opacity-40 blur-[2px] pointer-events-none select-none">
                {children}
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/50">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-emerald-50 border border-emerald-200">
                    <Lock className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="text-sm font-semibold text-slate-800 text-center px-4">
                    Disponível nos planos Pro e Premium
                </p>
                <Link
                    to="/pricing"
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                    Ver planos
                </Link>
            </div>
        </div>
    );
}

export const AnalyticsPage = () => {
    const { analytics, loading: analyticsLoading } = useGoalAnalytics();
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const tier = useEffectiveTier();

    if (analyticsLoading || authLoading) {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <div className="flex flex-col items-center gap-4">
                    <LoaderCircle className="h-12 w-12 animate-spin text-emerald-600" />
                    <p className="text-sm font-medium text-emerald-900 animate-pulse">
                        Carregando análises...
                    </p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    const { goals, transactions, recentTransactions } = analytics;
    const isFree = tier === "FREE";

    if (goals.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400 text-sm">
                Nenhuma caixinha encontrada. Crie sua primeira meta no dashboard.
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 w-full px-4 pb-8">
            <h1 className="text-2xl font-semibold text-slate-900 mt-4 m-2 p-2">Análise das caixinhas</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2">
                    <EvolutionChart transactions={transactions} goals={goals} />
                </div>
                <div>
                    <OverallProgress goals={goals} />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {isFree ? (
                    <>
                        <LockedChart><DistributionChart goals={goals} /></LockedChart>
                        <LockedChart><ProgressComparison goals={goals} /></LockedChart>
                    </>
                ) : (
                    <>
                        <DistributionChart goals={goals} />
                        <ProgressComparison goals={goals} />
                    </>
                )}
            </div>

            {isFree ? (
                <LockedChart><RecentTransactions recentTransactions={recentTransactions} /></LockedChart>
            ) : (
                <RecentTransactions recentTransactions={recentTransactions} />
            )}
        </div>
    );
};
