import { useState } from "react";
import { goalService } from "../../services/goal/goal.service";

export const useAddAmount = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (goalId: string, amount: number) => 
    {
        try {
            setLoading(true);
            const response = await goalService.addAmount(goalId, {goalId, amount});
            return response;
        } catch (error) {
            console.error(`Erro ao tentar adicionar valor à meta: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}