import { useState } from "react";
import { userService } from "../../services/user/user.service";

export const useCreateUser = () => 
{

    const [loading, setLoading] = useState(false);
    
        const execute = async (data: object) => 
        {
            try {
                setLoading(true);
                const response = await userService.register(data);
                return response;
            } catch (error) {
                console.error(`Erro ao tentar criar usuário: ${error}`);
            } finally {
                setLoading(false);
            }
        };
    
        return { execute, loading };

}