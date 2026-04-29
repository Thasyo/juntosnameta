import type { SubscriptionPaymentGateway, SubscriptionCheckoutResponse } from "../../src/domain/subscription/gateway/subscriptionPayment.gateway";
import type { SubscriptionPlan } from "../../src/domain/subscription/entity/Subscription.entity";

export class SubscriptionPaymentGatewayMock implements SubscriptionPaymentGateway {
    public createSessionCalled = false;
    public cancelCalled = false;
    public cancelledSubscriptionId: string | null = null;

    async createSubscriptionCheckoutSession(
        _userId: string,
        _plan: SubscriptionPlan,
        _successUrl: string,
        _cancelUrl: string
    ): Promise<SubscriptionCheckoutResponse> {
        this.createSessionCalled = true;
        return {
            sessionId: "cs_test_subscription_123",
            checkoutUrl: "https://checkout.stripe.com/pay/cs_test_subscription_123",
            client_secret: "pi_test_secret_abc",
        };
    }

    async cancelSubscription(stripeSubscriptionId: string): Promise<void> {
        this.cancelCalled = true;
        this.cancelledSubscriptionId = stripeSubscriptionId;
    }
}
