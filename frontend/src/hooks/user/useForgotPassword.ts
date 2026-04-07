import { useState } from "react";
import { userService } from "../../services/user/user.service";

export const useForgotPassword = () => 
{

    const [loading, setLoading] = useState(false);
    
    const execute = async (data: object) => 
    {
        try {
            setLoading(true);
            const response = await userService.forgotPassword(data);
            return response;
        } catch (error) {
            console.error(`Erro ao tentar acessar processo de reset de senha: ${error}`);
        } finally {
            setLoading(false);
        }
    };
    
    return { execute, loading };
}