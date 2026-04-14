import Stripe from 'stripe';
import { Order } from "../../../domain/order/entity/order.entity";
import { PaymentGateway, PaymentSessionResponse } from "../../../domain/payment/gateway/payment.gateway";

export class StripePaymentGateway implements PaymentGateway
{
    private stripe: Stripe.Stripe;

    private constructor(apiKey: string)
    {
        this.stripe = new (Stripe as any)(apiKey, {
            apiVersion: '2023-10-16'
        });
    }

    public static create(apiKey: string): StripePaymentGateway
    {
        return new StripePaymentGateway(apiKey);
    }

    public async createCheckoutSession(order: Order): Promise<PaymentSessionResponse>
    {
        const lineItems = order.getItems().map(item => ({
            price_data: {
                currency: 'brl',
                product_data: {
                    name: item.description,
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: 1,
        }));

        const session = await this.stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${process.env.ALLOWED_ORIGINS}/payment/success?session_id={CHECKOUT_SESSION_ID}&goalId=${order.getGoalId()}`,
            cancel_url: `${process.env.ALLOWED_ORIGINS}/payment/cancel`,
            metadata: {
                orderId: order.getId(),
                goalId: order.getGoalId()
            }
        });

        return {
            sessionId: session.id,
            client_secret: session.client_secret as string,
            checkoutUrl: session.url as string
        };
    }
}