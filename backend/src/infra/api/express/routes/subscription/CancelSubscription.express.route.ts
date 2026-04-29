import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { CancelSubscriptionUseCase } from "../../../../../usecases/subscription/CancelSubscription.usecase";

export class CancelSubscriptionRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CancelSubscriptionUseCase
    ) {}

    public static create(usecase: CancelSubscriptionUseCase): CancelSubscriptionRoute
    {
        return new CancelSubscriptionRoute("/subscriptions/cancel", HttpMethod.POST, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const userId = (request as any).userId;
                const output = await this.usecase.execute({ userId });
                response.status(200).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
