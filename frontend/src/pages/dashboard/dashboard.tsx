import { LoaderCircle, DiamondPlus, Target } from "lucide-react";
import { GoalList } from "../../components/goal/GoalList";
import { useGoalsByUserId } from "../../hooks/goal/useGoalsByUserId";
import { Button } from "../../components/ui/button";

export const Dashboard = () => {
    const userId = '2f66b28b-dc3c-4256-a425-9fd83a8997ed';
    const {goals, loading, refetch} = useGoalsByUserId(userId);

    if(loading)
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

    return (
        <div className="flex flex-col justify-center w-full h-full">
            <div className="flex justify-between items-center m-2 gap-4 p-4">
                <h1 className="text-2xl text-center font-semibold" >Caixinhas</h1>
                <Button className="bg-green-600 text-white p-2 flex justify-center items-center hover:shadow-green-200 shadow-2xs hover:bg-green-700">
                    <DiamondPlus />
                    Nova Meta
                </Button>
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
                        Organize suas finanças criando sua primeira caixinha de objetivos.
                    </p>
                </div>

                <Button 
                    variant="outline" 
                    className="w-full max-w-60 sm:w-auto border-emerald-600 text-emerald-600 font-bold h-12 sm:h-10 rounded-full"
                >
                    Começar agora
                </Button>
            </div>
            ): (
                <GoalList goals={goals} onDeleteSuccess={refetch}/>
            )}
        </div>
    )
}