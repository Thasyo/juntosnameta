import { useState } from "react";
import { pdfService } from "../../services/pdf/pdf.service";

export const usePreviewPDF = () => 
{

    const [loading, setLoading] = useState(false);

    const execute = async (goalId: string, data: object) => 
    {
        try {
            setLoading(true);
            const response = await pdfService.preview(goalId, data);
            return response;
        } catch (error) {
            console.error(`Erro ao tentar gerar o preview do PDF: ${error}`);
        } finally {
            setLoading(false);
        }
    };

    return { execute, loading };

}