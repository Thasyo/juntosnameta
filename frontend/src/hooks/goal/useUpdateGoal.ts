import { useState } from "react";
import { goalService } from "../../services/goal/goal.service";

export const useUpdateGoal = () => {
    const [loading, setLoading] = useState(false);

    const execute = async (id: string, data: object) => {
        try {
            setLoading(true);
            const response = await goalService.updateGoal(id, data);
            return response;
        } catch (error) {
            console.error(`Erro ao atualizar meta: ${error}`);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };
};
