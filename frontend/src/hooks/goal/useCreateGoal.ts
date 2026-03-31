import { useState } from "react";
import { goalService } from "../../services/goal/goal.service";

export const useCreateGoal = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (data: object) => 
    {
        try {
            setLoading(true);
            const response = await goalService.createGoal(data);
            return response;
        } catch (error) {
            console.error(`Erro ao tentar criar meta: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}