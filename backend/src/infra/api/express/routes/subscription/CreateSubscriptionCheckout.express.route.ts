import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { CreateSubscriptionCheckoutUseCase } from "../../../../../usecases/subscription/CreateSubscriptionCheckout.usecase";
import type { SubscriptionPlan } from "../../../../../domain/subscription/entity/Subscription.entity";

export class CreateSubscriptionCheckoutRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CreateSubscriptionCheckoutUseCase
    ) {}

    public static create(usecase: CreateSubscriptionCheckoutUseCase): CreateSubscriptionCheckoutRoute
    {
        return new CreateSubscriptionCheckoutRoute("/subscriptions/checkout", HttpMethod.POST, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const userId = (request as any).userId;
                const { plan } = request.body as { plan: SubscriptionPlan };

                if (!plan || !["PRO", "PREMIUM"].includes(plan)) {
                    response.status(400).json({ message: "Plano inválido. Use PRO ou PREMIUM." });
                    return;
                }

                const output = await this.usecase.execute({ userId, plan });
                response.status(200).json(output);
            } catch (error) {
                response.status(500).json({ message: (error as Error).message });
            }
        };
    }
}
