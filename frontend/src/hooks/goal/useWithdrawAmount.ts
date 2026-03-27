import { useState } from "react";
import { goalService } from "../../services/goal/goal.service";

export const useWithdrawAmount = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (goalId: string, amount: number) => 
    {
        try {
            setLoading(true);
            const response = await goalService.withdrawAmount(goalId, {goalId, amount});
            return response;
        } catch (error) {
            console.error(`Erro ao tentar retirar valor da meta: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}