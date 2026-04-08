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
                // No mundo real, aqui você validaria o 'stripe-signature'
                const { id: stripeSessionId, payment_method_types } = request.body.data.object;

                await this.usecase.execute({
                    stripeSessionId,
                    paymentMethod: payment_method_types?.[0] || "unknown"
                });

                response.status(200).send();
            } catch (error) {
                response.status(400).json({ 
                    success: false 
                });
            }
        };
    }
}