import type { SubscriptionGateway } from "../../domain/subscription/gateway/subscription.gateway";
import type { Subscription } from "../../domain/subscription/entity/Subscription.entity";
import type { UseCase } from "../usecase";

export type FindSubscriptionByUserIdInputDto = {
    userId: string;
};

export type FindSubscriptionByUserIdOutputDto = {
    subscription: Subscription | null;
};

export class FindSubscriptionByUserIdUseCase implements UseCase<FindSubscriptionByUserIdInputDto, FindSubscriptionByUserIdOutputDto>
{
    private constructor(private readonly subscriptionGateway: SubscriptionGateway) {}

    public static create(subscriptionGateway: SubscriptionGateway): FindSubscriptionByUserIdUseCase
    {
        return new FindSubscriptionByUserIdUseCase(subscriptionGateway);
    }

    public async execute(input: FindSubscriptionByUserIdInputDto): Promise<FindSubscriptionByUserIdOutputDto>
    {
        const subscription = await this.subscriptionGateway.findByUserId(input.userId);
        return { subscription };
    }
}
