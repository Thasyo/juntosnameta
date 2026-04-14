import { Download, ShoppingBag } from "lucide-react";
import { Button } from "../../components/ui/button";
import { PaymentLayout } from "./Layout";
import { useDownloadPDF } from "../../hooks/pdf/useDownloadPDF";
import { toast } from "sonner";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export function ConfirmPaymentPage()
{
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const goalId = searchParams.get("goalId");
    const { execute: download, loading } = useDownloadPDF();

    const handleDownload = async () =>
    {
        if (!goalId) {
            toast.error("Meta inválida.");
            return;
        }

        try 
        {   
            const result = await download(goalId);

            const urlPdf = window.URL.createObjectURL(result as Blob);

            const a = document.createElement("a");
            a.href = urlPdf;

            let fileName = "meta.pdf";

            a.download = fileName;

            document.body.appendChild(a);
            a.click();
            a.remove();

            window.URL.revokeObjectURL(urlPdf);

            toast.success("Download concluído!");
        } 
        catch (error) 
        {
            toast.error("Erro ao fazer download do PDF. Entre em contato com o suporte.");
        }
    };

    return (
        <PaymentLayout>
            <ShoppingBag className="text-green-600 w-12 h-12"/>

            <div className="text-center">
                <h2 className="text-xl font-bold text-slate-900">
                    Pagamento Confirmado!
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                    Faça o download do seu PDF personalizado
                </p>
            </div>

            <div className="flex gap-10">
                <Button 
                    onClick={() => navigate('/')}
                    variant={'default'}
                >
                    Página Inicial
                </Button>
                <Button 
                    onClick={handleDownload} // 👈 FALTAVA ISSO
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700"
                >
                    <Download/>
                    <span>
                        {loading ? "Baixando..." : "Download"}
                    </span>
                </Button>
            </div>
        </PaymentLayout>
    );
}