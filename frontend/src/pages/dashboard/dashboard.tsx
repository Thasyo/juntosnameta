import { LoaderCircle, Target } from "lucide-react";
import { GoalList } from "../../components/goal/GoalList";
import { useGoalsByUserId } from "../../hooks/goal/useGoalsByUserId";
import { CreateGoalModal } from "../../components/goal/CreateGoalModal";
import { useAuth } from "../../hooks/auth/useAuth";
import { DashboardAnalytics } from "../../components/goal/DashboardAnalytics";
import { useGoalAnalytics } from "../../hooks/goal/useGoalAnalytics";

export const Dashboard = () => {
    const {goals, loading, refetch} = useGoalsByUserId();
    const { analytics, loading: analyticsLoading, refetch: refetchAnalytics } = useGoalAnalytics();

    const refetchAll = () => { refetch(); refetchAnalytics(); };
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    if(loading || authLoading || analyticsLoading)
    {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <div className="flex flex-col items-center gap-4">
                    <LoaderCircle className="h-12 w-12 animate-spin text-emerald-600" />
                    <p className="text-sm font-medium text-emerald-900 animate-pulse">
                        Carregando suas metas...
                    </p>
                </div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null; 
    }

    return (
        <div className="flex flex-col justify-center w-full h-full">
            <div className="flex justify-between items-center m-2 gap-4 p-4">
                <h1 className="text-2xl text-center font-semibold" >Caixinhas</h1>
                <CreateGoalModal refetch={refetchAll} />
            </div>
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
            ): (
                <GoalList goals={goals} onDeleteSuccess={refetchAll}/>
            )}
            <DashboardAnalytics analytics={analytics} />
        </div>
    )
}