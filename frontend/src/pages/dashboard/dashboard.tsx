import { LoaderCircle, Target } from "lucide-react";
import { GoalCard } from "../../components/goal/GoalCard";
import { useGoalsByUserId } from "../../hooks/goal/useGoalsByUserId";
import { CreateGoalModal } from "../../components/goal/CreateGoalModal";
import { useAuth } from "../../hooks/auth/useAuth";
import { DashboardAnalytics } from "../../components/goal/DashboardAnalytics";
import { useGoalAnalytics } from "../../hooks/goal/useGoalAnalytics";
import { DashboardLoja } from "../../components/dashboard/DashboardLoja";
import { DashboardBlog } from "../../components/dashboard/DashboardBlog";
import { DashboardCarousel } from "../../components/dashboard/DashboardCarousel";

export const Dashboard = () => {
    const { goals, loading, refetch } = useGoalsByUserId();
    const { analytics, loading: analyticsLoading, refetch: refetchAnalytics } = useGoalAnalytics();
    const refetchAll = () => { refetch(); refetchAnalytics(); };
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    if (loading || authLoading || analyticsLoading) {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <div className="flex flex-col items-center gap-4">
                    <LoaderCircle className="h-12 w-12 animate-spin text-emerald-600" />
                    <p className="text-sm font-medium text-emerald-900 animate-pulse">
                        Carregando suas metas...
                    </p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    return (
        <div className="flex flex-col w-full h-full">
            {/* Caixinhas header */}
            <div className="flex justify-between items-center px-4 sm:px-8 pt-6 pb-4 gap-4">
                <h1 className="text-2xl font-semibold">Caixinhas</h1>
                <CreateGoalModal refetch={refetchAll} />
            </div>

            {/* Caixinhas carousel */}
            {goals.length === 0 ? (
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200
                    w-[92%] max-w-2xl mx-auto my-8 p-6 sm:p-10 gap-6 rounded-3xl bg-slate-50/50">
                    <div className="p-4 bg-white rounded-full shadow-sm border border-slate-100">
                        <Target className="h-8 w-8 text-slate-400" />
                    </div>
                    <div className="space-y-2 text-center px-2">
                        <p className="text-lg font-bold text-slate-900 leading-tight">
                            Nenhuma meta criada ainda
                        </p>
                        <p className="text-sm text-slate-500 max-w-70 mx-auto">
                            Organize seus sonhos criando sua primeira caixinha de objetivos.
                        </p>
                    </div>
                    <CreateGoalModal refetch={refetchAll} />
                </div>
            ) : (
                <DashboardCarousel scrollAmount={336}>
                    {goals.map((goal: any) => (
                        <div key={goal.id} className="snap-start flex-none w-[82vw] sm:w-80">
                            <GoalCard goal={goal} onDeleteSuccess={refetchAll} />
                        </div>
                    ))}
                </DashboardCarousel>
            )}

            <DashboardAnalytics analytics={analytics} />
            <DashboardLoja />
            <DashboardBlog />
        </div>
    );
};
