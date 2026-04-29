import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { DeleteAffiliateProductUseCase } from "../../../../../../usecases/affiliateStore/DeleteAffiliateProduct.usecase";

export class AdminDeleteAffiliateProductRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: DeleteAffiliateProductUseCase
    ) {}

    public static create(usecase: DeleteAffiliateProductUseCase): AdminDeleteAffiliateProductRoute
    {
        return new AdminDeleteAffiliateProductRoute("/admin/store/products/:id", HttpMethod.DELETE, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const id = request.params["id"] as string;
                const output = await this.usecase.execute({ id });
                response.status(200).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
