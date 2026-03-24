import { useEffect, useState } from "react";
import { goalService } from "../../services/goal/goal.service";
import type { Goal } from "../../types/goal/goal";

export const useGoalsByUserId = (userId: string) => {

    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchGoals = async () => {
        try
        {
            const response = await goalService.getGoalsByUserId(userId);
            setGoals(response.data.goals);
        } catch(error) {
            console.error(`Erro ao buscar metas: `, error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoals();
    }, []);

    return {
        goals,
        loading,
        refetch: fetchGoals
    }

}