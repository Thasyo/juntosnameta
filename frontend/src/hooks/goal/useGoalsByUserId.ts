import { useCallback, useEffect, useState } from "react";
import { goalService } from "../../services/goal/goal.service";
import type { Goal } from "../../types/goal/goal";
import { useAuth } from "../auth/useAuth";

export const useGoalsByUserId = () => {

    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    const fetchGoals = useCallback(async() =>
    {

        if (!isAuthenticated) 
        {
            setGoals([]);
            setLoading(false);
            return;
        }

        try
        {
            const response = await goalService.getGoalsByUserId();
            setGoals(response.data?.goals || []);
        } catch(error) {
            console.error(`Erro ao buscar metas: `, error);
            setGoals([]);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        if (!authLoading) {
            fetchGoals();
        }
    }, [fetchGoals, authLoading]);

    return {
        goals,
        loading: loading || authLoading,
        refetch: fetchGoals
    }

}