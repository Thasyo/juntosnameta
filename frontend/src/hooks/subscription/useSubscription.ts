import { useQuery } from "@tanstack/react-query";
import { subscriptionService } from "../../services/subscription/subscription.service";

export const useSubscription = () => {
    const { data, isLoading, refetch } = useQuery({
        queryKey: ["my-subscription"],
        queryFn: () => subscriptionService.getMySubscription(),
        staleTime: 0,
        retry: false,
    });

    return {
        subscription: data?.subscription ?? null,
        isActive: data?.subscription?.status === "ACTIVE",
        isLoading,
        refetch,
    };
};
