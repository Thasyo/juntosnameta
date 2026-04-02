import { useState } from "react";
import { userService } from "../../services/user/user.service";

export const useLogin = () => 
{

    const [loading, setLoading] = useState(false);
    
        const execute = async (data: object) => 
        {
            try {
                setLoading(true);
                const response = await userService.login(data);
                return response;
            } catch (error) {
                console.error(`Erro ao tentar fazer login: ${error}`);
            } finally {
                setLoading(false);
            }
        };
    
        return { execute, loading };

}