import { useParams } from "react-router-dom"; 
import { LoaderCircle } from "lucide-react";
import { useGoalById } from "../../hooks/goal/useGoalById";
import { GoalHeader } from "../../components/goal/GoalHeader";
import { ProgressBar } from "../../components/goal/ProgressBar";
import { GoalSquares } from "../../components/goal/GoalSquares";

export const GoalDetails = () => 
{

    const { id } = useParams();
    const {goal, loading, refetch} = useGoalById(id as string);

    if(loading)
    {
        return (
            <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                <div className="flex flex-col items-center gap-4">
                    <LoaderCircle className="h-12 w-12 animate-spin text-emerald-600" />
                    <p className="text-sm font-medium text-emerald-900 animate-pulse">
                        Carregando detalhes da meta...
                    </p>
                </div>
            </div>
        )
    }

    return(
        <div className="flex flex-col justify-center w-full h-full">
            {!goal ? (
                <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-100">
                    <div className="flex flex-col items-center gap-4">
                        <p className="text-sm font-medium text-emerald-900 animate-pulse">
                            Ocorreu um erro tentar buscar informações da meta.
                        </p>
                    </div>
                </div>
            ): (
                <div className="p-6 space-y-6">
                    <GoalHeader goal={goal} />
                    <ProgressBar goal={goal} />
                    <GoalSquares goal={goal} onSaveSuccess={refetch}/>
                </div>
            )}
        </div>
    );
}