import { useMutation, useQueryClient } from "@tanstack/react-query";
import { subscriptionService } from "../../services/subscription/subscription.service";
import { toast } from "sonner";

export const useCancelSubscription = () => {
    const queryClient = useQueryClient();

    const { mutateAsync, isPending } = useMutation({
        mutationFn: () => subscriptionService.cancel(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["my-subscription"] });
            toast.success("Assinatura cancelada com sucesso.");
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    return { cancelSubscription: mutateAsync, isLoading: isPending };
};
