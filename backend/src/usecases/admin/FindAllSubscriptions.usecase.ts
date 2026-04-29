import type { SubscriptionGateway } from "../../domain/subscription/gateway/subscription.gateway";
import type { UseCase } from "../usecase";

export type FindAllSubscriptionsOutputDto = {
    subscriptions: Array<{
        id: string;
        userId: string;
        planType: string;
        status: string;
        currentPeriodEnd?: string | undefined;
        createdAt: string;
    }>;
};

export class FindAllSubscriptionsUseCase implements UseCase<void, FindAllSubscriptionsOutputDto>
{
    private constructor(private readonly subscriptionGateway: SubscriptionGateway) {}

    public static create(subscriptionGateway: SubscriptionGateway): FindAllSubscriptionsUseCase
    {
        return new FindAllSubscriptionsUseCase(subscriptionGateway);
    }

    public async execute(): Promise<FindAllSubscriptionsOutputDto>
    {
        const subscriptions = await this.subscriptionGateway.findAll();
        return {
            subscriptions: subscriptions.map(s => ({
                id: s.getId(),
                userId: s.getUserId(),
                planType: s.getPlanType(),
                status: s.getStatus(),
                ...(s.getCurrentPeriodEnd() !== undefined && { currentPeriodEnd: s.getCurrentPeriodEnd() }),
                createdAt: s.getCreatedAt(),
            }))
        };
    }
}
