import { useMutation } from "@tanstack/react-query";
import { subscriptionService } from "../../services/subscription/subscription.service";
import type { SubscriptionPlan } from "../../types/subscription";

export const useCreateSubscription = () => {
    const { mutateAsync, isPending } = useMutation({
        mutationFn: (plan: SubscriptionPlan) => subscriptionService.createCheckout(plan),
        onSuccess: (data) => {
            if (data.checkoutUrl) {
                window.location.href = data.checkoutUrl;
            }
        },
    });

    return { createSubscription: mutateAsync, isLoading: isPending };
};
