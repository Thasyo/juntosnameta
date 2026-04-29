import { api } from "../api";
import type { Subscription, SubscriptionPlan } from "../../types/subscription";

export const subscriptionService = {
    getMySubscription: async (): Promise<{ subscription: Subscription | null }> => {
        return api.get("/subscriptions/current");
    },

    createCheckout: async (plan: SubscriptionPlan): Promise<{ checkoutUrl: string; client_secret: string }> => {
        return api.post("/subscriptions/checkout", { plan });
    },

    cancel: async (): Promise<{ success: boolean; message: string }> => {
        return api.post("/subscriptions/cancel");
    },
};
