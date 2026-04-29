import { Subscription, SubscriptionPlan } from "../../domain/subscription/entity/Subscription.entity";
import type { SubscriptionGateway } from "../../domain/subscription/gateway/subscription.gateway";
import type { UseCase } from "../usecase";

export type ConfirmSubscriptionPaymentInputDto = {
    stripeSubscriptionId: string;
    stripeCustomerId: string;
    userId: string;
    plan: SubscriptionPlan;
    currentPeriodStart: string;
    currentPeriodEnd: string;
};

export type ConfirmSubscriptionPaymentOutputDto = {
    success: boolean;
};

export class ConfirmSubscriptionPaymentUseCase implements UseCase<ConfirmSubscriptionPaymentInputDto, ConfirmSubscriptionPaymentOutputDto>
{
    private constructor(
        private readonly subscriptionGateway: SubscriptionGateway
    ) {}

    public static create(subscriptionGateway: SubscriptionGateway): ConfirmSubscriptionPaymentUseCase
    {
        return new ConfirmSubscriptionPaymentUseCase(subscriptionGateway);
    }

    public async execute(input: ConfirmSubscriptionPaymentInputDto): Promise<ConfirmSubscriptionPaymentOutputDto>
    {
        let subscription = await this.subscriptionGateway.findByUserId(input.userId);

        if (subscription) {
            subscription.activate(
                input.stripeSubscriptionId,
                input.stripeCustomerId,
                input.currentPeriodStart,
                input.currentPeriodEnd,
                input.plan
            );
            await this.subscriptionGateway.update(subscription);
        } else {
            subscription = Subscription.create({
                userId: input.userId,
                planType: input.plan,
                stripeSubscriptionId: input.stripeSubscriptionId,
                stripeCustomerId: input.stripeCustomerId,
                currentPeriodStart: input.currentPeriodStart,
                currentPeriodEnd: input.currentPeriodEnd,
            });
            await this.subscriptionGateway.save(subscription);
        }

        return { success: true };
    }
}
