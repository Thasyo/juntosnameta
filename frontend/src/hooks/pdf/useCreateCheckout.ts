import { useState } from "react";
import { pdfService } from "../../services/pdf/pdf.service";

export const useCreateCheckout = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (data: object) => 
    {
        try {
            setLoading(true);
            const response = await pdfService.create(data);
            return response;
        } catch (error) {
            console.error(`Erro ao tentar gerar conexão com o Stripe: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}