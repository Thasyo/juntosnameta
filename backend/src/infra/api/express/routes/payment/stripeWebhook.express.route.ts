import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { ConfirmPdfPaymentUseCase } from "../../../../../usecases/pdfConfiguration/confirmPdfPayment.usecase";
import { ConfirmSubscriptionPaymentUseCase } from "../../../../../usecases/subscription/ConfirmSubscriptionPayment.usecase";
import type { SubscriptionPlan } from "../../../../../domain/subscription/entity/Subscription.entity";

export class StripeWebhookRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly confirmPdfPayment: ConfirmPdfPaymentUseCase,
        private readonly confirmSubscriptionPayment: ConfirmSubscriptionPaymentUseCase
    ){}

    public static create(
        confirmPdfPayment: ConfirmPdfPaymentUseCase,
        confirmSubscriptionPayment: ConfirmSubscriptionPaymentUseCase
    ): StripeWebhookRoute
    {
        return new StripeWebhookRoute("/webhooks/stripe", HttpMethod.POST, confirmPdfPayment, confirmSubscriptionPayment);
    }

    public getPath(): string { return this.path; }
    public getHttpMethod(): HttpMethod { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const isBuffer = request.body instanceof Buffer;

                const event = isBuffer
                    ? JSON.parse(request.body.toString())
                    : request.body;

                if (!event?.type) {
                    response.status(400).json({ error: "Evento inválido" });
                    return;
                }

                if (event.type === "checkout.session.completed")
                {
                    const session = event.data.object;
                    const mode = session.mode;

                    if (mode === "payment") {
                        try {
                            await this.confirmPdfPayment.execute({
                                stripeSessionId: session.id,
                                paymentMethod: session.payment_method_types?.[0] || "card"
                            });
                        } catch (err) {
                            console.error("Erro ao confirmar pagamento PDF:", err);
                        }
                    }

                    if (mode === "subscription") {
                        try {
                            const meta = session.metadata ?? {};
                            const subscriptionId = session.subscription;
                            const customerId = session.customer;

                            await this.confirmSubscriptionPayment.execute({
                                stripeSubscriptionId: subscriptionId,
                                stripeCustomerId: customerId,
                                userId: meta.userId,
                                plan: meta.plan as SubscriptionPlan,
                                currentPeriodStart: new Date().toISOString(),
                                currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                            });
                        } catch (err) {
                            console.error("Erro ao confirmar assinatura:", err);
                        }
                    }
                }

                if (event.type === "customer.subscription.deleted")
                {
                    const subscription = event.data.object;
                    console.log("Assinatura cancelada via Stripe:", subscription.id);
                }

                if (event.type === "invoice.payment_failed")
                {
                    const invoice = event.data.object;
                    console.warn("Falha no pagamento da fatura:", invoice.id);
                }

                response.status(200).json({ received: true });
            }
            catch (error)
            {
                console.error("Erro no webhook Stripe:", error);
                response.status(400).send("Erro interno ao processar webhook");
            }
        };
    }
}
