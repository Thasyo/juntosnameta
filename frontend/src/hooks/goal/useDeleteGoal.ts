import { useState } from "react";
import { goalService } from "../../services/goal/goal.service";

export const useDeleteGoal = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (goalId: string) => 
    {
        try {
            setLoading(true);
            const response = await goalService.deleteGoal(goalId, { goalId });
            return response;
        } catch (error) {
            console.error(`Erro ao tentar deletar meta: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}