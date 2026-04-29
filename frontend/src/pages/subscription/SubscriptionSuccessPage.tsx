import { CheckCircle, Zap, LayoutDashboard } from "lucide-react";
import { Button } from "../../components/ui/button";
import { PaymentLayout } from "../payment/Layout";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PLANS } from "../../types/subscription";

const PLAN_COLORS: Record<string, string> = {
    PRO:     "text-blue-600",
    PREMIUM: "text-amber-500",
};

const PLAN_BG: Record<string, string> = {
    PRO:     "bg-blue-50",
    PREMIUM: "bg-amber-50",
};

export function SubscriptionSuccessPage()
{
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const plan = searchParams.get("plan") ?? "PRO";

    const planInfo = PLANS.find(p => p.plan === plan);
    const colorClass = PLAN_COLORS[plan] ?? "text-emerald-600";
    const bgClass = PLAN_BG[plan] ?? "bg-emerald-50";

    return (
        <PaymentLayout>
            <div className={`p-4 rounded-full ${bgClass}`}>
                <Zap className={`w-12 h-12 ${colorClass}`} />
            </div>

            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">
                    Assinatura Confirmada!
                </h2>
                <p className="text-slate-500 text-sm">
                    Bem-vindo ao{" "}
                    <span className={`font-bold ${colorClass}`}>
                        {planInfo?.name ?? `Plano ${plan}`}
                    </span>
                    . Seus novos recursos já estão disponíveis.
                </p>
            </div>

            {planInfo && (
                <ul className="w-full space-y-2">
                    {planInfo.features.map(feature => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            {feature}
                        </li>
                    ))}
                </ul>
            )}

            <div className="flex flex-col gap-3 w-full">
                <Button
                    onClick={() => navigate("/")}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2"
                >
                    <LayoutDashboard className="h-4 w-4" />
                    Ir para o Dashboard
                </Button>
                <Button
                    onClick={() => navigate("/account/subscription")}
                    variant="outline"
                    className="w-full"
                >
                    Ver minha assinatura
                </Button>
            </div>
        </PaymentLayout>
    );
}
