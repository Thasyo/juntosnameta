import { useState } from "react";
import { userService } from "../../services/user/user.service";

export const useUpdateUser = () => 
{

    const [loading, setLoading] = useState(false);
    
        const execute = async (id: string, data: object) => 
        {
            try {
                setLoading(true);
                const response = await userService.updateUser(id, data);
                return response;
            } catch (error) {
                console.error(`Erro ao tentar fazer login: ${error}`);
            } finally {
                setLoading(false);
            }
        };
    
        return { execute, loading };

}