import { LoaderCircle } from "lucide-react";
import { useAuth } from "../../hooks/auth/useAuth";
import { useGoalAnalytics } from "../../hooks/goal/useGoalAnalytics";
import {
    EvolutionChart,
    OverallProgress,
    DistributionChart,
    ProgressComparison,
    RecentTransactions,
} from "../../components/goal/DashboardAnalytics";

export const AnalyticsPage = () => {
    const { analytics, loading: analyticsLoading } = useGoalAnalytics();
    const { isAuthenticated, isLoading: authLoading } = useAuth();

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
                <DistributionChart goals={goals} />
                <ProgressComparison goals={goals} />
            </div>

            <RecentTransactions recentTransactions={recentTransactions} />
        </div>
    );
};
