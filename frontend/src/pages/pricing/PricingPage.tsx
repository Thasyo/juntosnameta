import { Check, LoaderCircle } from "lucide-react";
import { PLANS } from "../../types/subscription";
import { useCreateSubscription } from "../../hooks/subscription/useCreateSubscription";
import { useSubscription } from "../../hooks/subscription/useSubscription";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";

export const PricingPage = () => {
    const { createSubscription, isLoading } = useCreateSubscription();
    const { subscription, isActive } = useSubscription();

    const handleSubscribe = async (plan: "PRO" | "PREMIUM") => {
        await createSubscription(plan);
    };

    const currentPlan = subscription?.planType;

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-5xl mx-auto px-6 pt-10 pb-6 border-b border-slate-200">
                <h1 className="text-2xl font-bold text-slate-800">Escolha seu Plano</h1>
                <p className="text-slate-500 text-sm mt-1">Invista na sua educação financeira. Cancele quando quiser.</p>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-10">
                {isActive && (
                    <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                        <p className="text-emerald-700 font-medium">
                            Você já possui o plano <strong>{subscription?.planType}</strong> ativo.{" "}
                            <Link to="/account/subscription" className="underline">Gerenciar assinatura</Link>
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PLANS.map(plan => (
                        <div
                            key={plan.plan}
                            className={`relative bg-white rounded-2xl p-8 flex flex-col border-2 transition-shadow ${
                                plan.highlighted
                                    ? "border-emerald-500 shadow-lg shadow-emerald-100"
                                    : "border-slate-200 shadow-sm"
                            }`}
                        >
                            {plan.highlighted && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                                    MAIS POPULAR
                                </span>
                            )}

                            <div className="mb-6">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <h2 className="text-2xl font-bold text-slate-900">{plan.name}</h2>
                                    {plan.originalPrice && (
                                        <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                                            {Math.round((1 - plan.price / plan.originalPrice) * 100)}% OFF
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-col mt-3">
                                    {plan.originalPrice && (
                                        <span className="text-slate-400 text-base line-through">
                                            R${plan.originalPrice.toFixed(2).replace(".", ",")}
                                            <span className="text-xs ml-1">/mês</span>
                                        </span>
                                    )}
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-extrabold text-emerald-700">
                                            R${plan.price.toFixed(2).replace(".", ",")}
                                        </span>
                                        <span className="text-slate-500 text-sm">/mês</span>
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-3 mb-8 flex-1">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                                        <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                onClick={() => handleSubscribe(plan.plan)}
                                disabled={isLoading || (isActive && currentPlan === plan.plan)}
                                className={`w-full ${
                                    plan.highlighted
                                        ? "bg-emerald-600 hover:bg-emerald-700"
                                        : "bg-slate-800 hover:bg-slate-900"
                                }`}
                            >
                                {isLoading ? (
                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                ) : isActive && currentPlan === plan.plan ? (
                                    "Plano Atual"
                                ) : (
                                    `Assinar ${plan.name}`
                                )}
                            </Button>
                        </div>
                    ))}
                </div>

                <p className="text-center text-xs text-slate-400 mt-8">
                    Pagamento seguro via Stripe. Cancele a qualquer momento sem multa.
                </p>
            </div>
        </div>
    );
};
