import Stripe from 'stripe';
import { SubscriptionPlan, PLAN_PRICES } from "../../../domain/subscription/entity/Subscription.entity";
import type { SubscriptionPaymentGateway, SubscriptionCheckoutResponse } from "../../../domain/subscription/gateway/subscriptionPayment.gateway";

export class StripeSubscriptionGateway implements SubscriptionPaymentGateway
{
    private stripe: Stripe.Stripe;

    private constructor(apiKey: string)
    {
        this.stripe = new (Stripe as any)(apiKey, { apiVersion: '2023-10-16' });
    }

    public static create(apiKey: string): StripeSubscriptionGateway
    {
        return new StripeSubscriptionGateway(apiKey);
    }

    public async createSubscriptionCheckoutSession(
        userId: string,
        plan: SubscriptionPlan,
        successUrl: string,
        cancelUrl: string
    ): Promise<SubscriptionCheckoutResponse>
    {
        const priceId = plan === "PRO"
            ? process.env.STRIPE_PRICE_PRO_ID
            : process.env.STRIPE_PRICE_PREMIUM_ID;

        if (!priceId) {
            throw new Error(`Price ID do plano ${plan} não configurado. Defina STRIPE_PRICE_${plan}_ID no .env`);
        }

        const session = await this.stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            success_url: successUrl,
            cancel_url: cancelUrl,
            metadata: { userId, plan },
        });

        return {
            sessionId: session.id,
            checkoutUrl: session.url as string,
            client_secret: session.client_secret as string,
        };
    }

    public async cancelSubscription(stripeSubscriptionId: string): Promise<void>
    {
        await this.stripe.subscriptions.cancel(stripeSubscriptionId);
    }
}
