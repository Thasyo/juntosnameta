import { useEffect, useState } from "react";
import { goalService } from "../../services/goal/goal.service";
import type { Goal } from "../../types/goal/goal";

export const useGoalById = (id: string) =>
{
    const [goal, setGoal] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchGoal = async() => {
        try
        {   
            const data = await goalService.getGoalById(id);
            setGoal(data);
        } catch(error) {
            console.error(`Erro ao mostrar detalhes da meta: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoal();
    }, []);

    return {
        goal,
        loading,
        refetch: fetchGoal
    }
}