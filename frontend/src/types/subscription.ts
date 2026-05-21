export type SubscriptionPlan = "PRO" | "PREMIUM";
export type SubscriptionStatus = "ACTIVE" | "CANCELLED" | "PAST_DUE" | "INACTIVE";

export interface Subscription {
    id: string;
    planType: SubscriptionPlan;
    status: SubscriptionStatus;
    currentPeriodStart?: string;
    currentPeriodEnd?: string;
    cancelledAt?: string;
}

export interface PlanInfo {
    plan: SubscriptionPlan;
    name: string;
    price: number;
    originalPrice?: number;
    features: string[];
    highlighted?: boolean;
}

export const PLANS: PlanInfo[] = [
    {
        plan: "PRO",
        name: "Plano Pro",
        price: 7.99,
        originalPrice: 19.99,
        features: [
            "Tudo do plano Freemium",
            "Novos tipos de caixinhas: Ímpar e Par",
            "Dashboard Completo com todos os gráficos de análise",
            "Suporte prioritário",
        ],
    },
    {
        plan: "PREMIUM",
        name: "Plano Premium",
        price: 10.99,
        originalPrice: 29.99,
        highlighted: true,
        features: [
            "Tudo do plano Pro",
            "Novos tipos de caixinhas: Fixo, Fibonacci e Aleatório",
            "Blog exclusivo: renda extra, educação financeira e muito mais",
            "Suporte VIP 24h",
        ],
    },
];
