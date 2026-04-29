import type { SubscriptionGateway } from "../../domain/subscription/gateway/subscription.gateway";
import type { SubscriptionPaymentGateway } from "../../domain/subscription/gateway/subscriptionPayment.gateway";
import type { UseCase } from "../usecase";

export type CancelSubscriptionInputDto = {
    userId: string;
};

export type CancelSubscriptionOutputDto = {
    success: boolean;
    message: string;
};

export class CancelSubscriptionUseCase implements UseCase<CancelSubscriptionInputDto, CancelSubscriptionOutputDto>
{
    private constructor(
        private readonly subscriptionGateway: SubscriptionGateway,
        private readonly subscriptionPaymentGateway: SubscriptionPaymentGateway
    ) {}

    public static create(
        subscriptionGateway: SubscriptionGateway,
        subscriptionPaymentGateway: SubscriptionPaymentGateway
    ): CancelSubscriptionUseCase
    {
        return new CancelSubscriptionUseCase(subscriptionGateway, subscriptionPaymentGateway);
    }

    public async execute(input: CancelSubscriptionInputDto): Promise<CancelSubscriptionOutputDto>
    {
        const subscription = await this.subscriptionGateway.findByUserId(input.userId);

        if (!subscription) {
            throw new Error("Nenhuma assinatura encontrada para este usuário.");
        }

        if (!subscription.isActive()) {
            throw new Error("A assinatura já está cancelada ou inativa.");
        }

        const stripeId = subscription.getStripeSubscriptionId();
        if (stripeId) {
            await this.subscriptionPaymentGateway.cancelSubscription(stripeId);
        }

        subscription.cancel();
        await this.subscriptionGateway.update(subscription);

        return { success: true, message: "Assinatura cancelada com sucesso." };
    }
}
