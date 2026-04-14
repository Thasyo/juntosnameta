import { useState } from "react";
import { pdfService } from "../../services/pdf/pdf.service";

export const useDownloadPDF = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (goalId: string) => 
    {
        try {
            setLoading(true);
            const response = await pdfService.download(goalId);
            return response;
        } catch (error) {
            console.error(`Erro ao tentar gerar o PDF: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}