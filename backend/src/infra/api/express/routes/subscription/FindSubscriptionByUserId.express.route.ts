import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindSubscriptionByUserIdUseCase } from "../../../../../usecases/subscription/FindSubscriptionByUserId.usecase";

export class FindSubscriptionByUserIdRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindSubscriptionByUserIdUseCase
    ) {}

    public static create(usecase: FindSubscriptionByUserIdUseCase): FindSubscriptionByUserIdRoute
    {
        return new FindSubscriptionByUserIdRoute("/subscriptions/current", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const userId = (request as any).userId;
                const { subscription } = await this.usecase.execute({ userId });

                if (!subscription) {
                    response.status(200).json({ subscription: null });
                    return;
                }

                response.status(200).json({
                    subscription: {
                        id: subscription.getId(),
                        planType: subscription.getPlanType(),
                        status: subscription.getStatus(),
                        currentPeriodStart: subscription.getCurrentPeriodStart(),
                        currentPeriodEnd: subscription.getCurrentPeriodEnd(),
                        cancelledAt: subscription.getCancelledAt(),
                    }
                });
            } catch (error) {
                response.status(500).json({ message: (error as Error).message });
            }
        };
    }
}
