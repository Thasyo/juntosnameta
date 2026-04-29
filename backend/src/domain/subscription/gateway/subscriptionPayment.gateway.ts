import { SubscriptionPlan } from "../entity/Subscription.entity";

export interface SubscriptionCheckoutResponse {
    sessionId: string;
    checkoutUrl: string;
    client_secret: string;
}

export interface SubscriptionPaymentGateway {
    createSubscriptionCheckoutSession(
        userId: string,
        plan: SubscriptionPlan,
        successUrl: string,
        cancelUrl: string
    ): Promise<SubscriptionCheckoutResponse>;

    cancelSubscription(stripeSubscriptionId: string): Promise<void>;
}
