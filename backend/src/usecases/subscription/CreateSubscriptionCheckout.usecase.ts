import type { SubscriptionPaymentGateway } from "../../domain/subscription/gateway/subscriptionPayment.gateway";
import { SubscriptionPlan } from "../../domain/subscription/entity/Subscription.entity";
import type { UseCase } from "../usecase";

export type CreateSubscriptionCheckoutInputDto = {
    userId: string;
    plan: SubscriptionPlan;
};

export type CreateSubscriptionCheckoutOutputDto = {
    checkoutUrl: string;
    client_secret: string;
};

export class CreateSubscriptionCheckoutUseCase implements UseCase<CreateSubscriptionCheckoutInputDto, CreateSubscriptionCheckoutOutputDto>
{
    private constructor(
        private readonly subscriptionPaymentGateway: SubscriptionPaymentGateway
    ) {}

    public static create(subscriptionPaymentGateway: SubscriptionPaymentGateway): CreateSubscriptionCheckoutUseCase
    {
        return new CreateSubscriptionCheckoutUseCase(subscriptionPaymentGateway);
    }

    public async execute(input: CreateSubscriptionCheckoutInputDto): Promise<CreateSubscriptionCheckoutOutputDto>
    {
        const appUrl = process.env.APP_URL ?? "http://localhost";

        const { checkoutUrl, client_secret } = await this.subscriptionPaymentGateway.createSubscriptionCheckoutSession(
            input.userId,
            input.plan,
            `${appUrl}/subscription/success?plan=${input.plan}`,
            `${appUrl}/pricing`
        );

        return { checkoutUrl, client_secret };
    }
}
