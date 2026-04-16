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

    public getPath(): string {  
        return this.path; 
    }

    public getHttpMethod(): HttpMethod { 
        return this.method; 
    }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const isBuffer = request.body instanceof Buffer;

                const rawBody = isBuffer 
                    ? request.body.toString() 
                    : JSON.stringify(request.body);

                const event = isBuffer 
                    ? JSON.parse(request.body.toString()) 
                    : request.body;

                if (!event?.type) {
                    console.error("Evento inválido (sem type)");
                    response.status(400).json({ error: "Evento inválido" });
                }

                if (event.type === 'checkout.session.completed')
                {
                    const session = event.data.object;

                    if (!session.metadata || Object.keys(session.metadata).length === 0) {
                        console.warn("⚠️ METADATA VAZIA — PROVÁVEL ERRO AQUI");
                    }

                    try
                    {
                        const result = await this.usecase.execute({
                            stripeSessionId: session.id,
                            paymentMethod: session.payment_method_types?.[0] || "card"
                        });
                    } 
                    catch (err)
                    {
                        console.error("ERRO NO USECASE:", err);
                    }
                }

                response.status(200).json({ received: true });

            } 
            catch (error) 
            {
                console.error("💥 ERRO GERAL NO WEBHOOK:", error);
                response.status(400).send("Erro interno ao processar webhook");
            }
        };
    }
}