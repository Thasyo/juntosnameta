import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { CreateAffiliateProductUseCase } from "../../../../../../usecases/affiliateStore/CreateAffiliateProduct.usecase";

export class AdminCreateAffiliateProductRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CreateAffiliateProductUseCase
    ) {}

    public static create(usecase: CreateAffiliateProductUseCase): AdminCreateAffiliateProductRoute
    {
        return new AdminCreateAffiliateProductRoute("/admin/store/products", HttpMethod.POST, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const { name, description, imageUrl, affiliateUrl, displayPrice, categoryId } = request.body;
                const output = await this.usecase.execute({ name, description, imageUrl, affiliateUrl, displayPrice, categoryId });
                response.status(201).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
