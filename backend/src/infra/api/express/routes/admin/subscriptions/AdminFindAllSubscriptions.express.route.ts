import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { FindAllSubscriptionsUseCase } from "../../../../../../usecases/admin/FindAllSubscriptions.usecase";

export class AdminFindAllSubscriptionsRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindAllSubscriptionsUseCase
    ) {}

    public static create(usecase: FindAllSubscriptionsUseCase): AdminFindAllSubscriptionsRoute
    {
        return new AdminFindAllSubscriptionsRoute("/admin/subscriptions", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (_request: Request, response: Response) =>
        {
            try {
                const output = await this.usecase.execute();
                response.status(200).json(output);
            } catch (error) {
                response.status(500).json({ message: (error as Error).message });
            }
        };
    }
}
