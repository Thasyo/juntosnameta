import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { ConfirmPdfPaymentUseCase } from "../../../../../usecases/pdfConfiguration/confirmPdfPayment.usecase";

export class StripeWebhookRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: ConfirmPdfPaymentUseCase
    ){}

    public static create(usecase: ConfirmPdfPaymentUseCase): StripeWebhookRoute
    {
        return new StripeWebhookRoute(
            `/webhooks/stripe`,
            HttpMethod.POST, 
            usecase
        );
    }

    public getPath(): string
    {  
        return this.path; 
    }

    public getHttpMethod(): HttpMethod 
    { 
        return this.method; 
    }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                // PRODUÇÃO: fazer a validação do stripe-signature
                const body = request.body instanceof Buffer ? JSON.parse(request.body.toString()) : request.body;

                const event = body;

                if (event.type === 'checkout.session.completed')
                {
                    const session = event.data.object;
                    const stripeSessionId = session.id;

                    await this.usecase.execute({
                        stripeSessionId,
                        paymentMethod: session.payment_method_types?.[0] || "card"
                    });
                }

                response.status(200).json({ received: true });

            } catch (error) {
                console.error("❌ Erro no Webhook:", error);
                response.status(400).send("Erro interno ao processar webhook");
            }
        };
    }
}