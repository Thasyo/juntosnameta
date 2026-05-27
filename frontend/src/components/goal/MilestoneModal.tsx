import * as React from "react";
import { toPng } from "html-to-image";
import { Download, Share2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";
import { MilestoneCard } from "./MilestoneCard";

interface MilestoneModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    userName: string;
    goalTitle: string;
    milestone: 25 | 50 | 75 | 100;
}

export function MilestoneModal({ open, onOpenChange, userName, goalTitle, milestone }: MilestoneModalProps) {
    const cardRef = React.useRef<HTMLDivElement>(null);
    const [exporting, setExporting] = React.useState(false);

    const generateImage = async (): Promise<Blob | null> => {
        if (!cardRef.current) return null;
        try {
            const dataUrl = await toPng(cardRef.current, {
                pixelRatio: 2,
                cacheBust: true,
            });
            const res = await fetch(dataUrl);
            return await res.blob();
        } catch {
            return null;
        }
    };

    const handleShare = async () => {
        setExporting(true);
        try {
            const blob = await generateImage();
            if (!blob) { toast.error("Erro ao gerar a imagem."); return; }

            const file = new File([blob], `juntosnameta-${milestone}pct.png`, { type: "image/png" });

            if (navigator.share && navigator.canShare?.({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: "Juntos na Meta",
                    text: `Atingi ${milestone}% da minha meta! 🎉`,
                });
            } else {
                downloadBlob(blob, file.name);
                toast.info("Compartilhamento não suportado neste dispositivo. A imagem foi baixada.");
            }
        } catch (err: any) {
            if (err?.name !== "AbortError") toast.error("Erro ao compartilhar.");
        } finally {
            setExporting(false);
        }
    };

    const handleDownload = async () => {
        setExporting(true);
        try {
            const blob = await generateImage();
            if (!blob) { toast.error("Erro ao gerar a imagem."); return; }
            downloadBlob(blob, `juntosnameta-${milestone}pct.png`);
            toast.success("Imagem salva com sucesso!");
        } finally {
            setExporting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm p-6 flex flex-col items-center gap-4">
                <div className="flex w-full justify-between items-center">
                    <h2 className="text-lg font-bold text-slate-900">Marco atingido! 🎉</h2>
                    <button
                        onClick={() => onOpenChange(false)}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <p className="text-sm text-slate-500 text-center -mt-2">
                    Compartilhe sua conquista nas redes sociais!
                </p>

                {/* card preview — scaled down on screen, full res on export */}
                <div style={{
                    transform: "scale(0.58)",
                    transformOrigin: "top center",
                    height: "360px",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                }}>
                    <MilestoneCard
                        ref={cardRef}
                        userName={userName}
                        goalTitle={goalTitle}
                        milestone={milestone}
                    />
                </div>

                <div className="flex gap-3 w-full mt-2">
                    <Button
                        variant="outline"
                        className="flex-1 gap-2"
                        onClick={handleDownload}
                        disabled={exporting}
                    >
                        {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                        Baixar
                    </Button>
                    <Button
                        className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                        onClick={handleShare}
                        disabled={exporting}
                    >
                        {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />}
                        Compartilhar
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
