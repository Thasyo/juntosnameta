import { useAuth } from "./auth/useAuth";
import { useSubscription } from "./subscription/useSubscription";
import { getUserTier, type PlanTier } from "../utils/challengeBlocks";

export const useEffectiveTier = (): PlanTier => {
    const { data } = useAuth();
    const { subscription } = useSubscription();
    const role = data?.user?.role as string | undefined;
    return getUserTier(subscription ?? null, role);
};
