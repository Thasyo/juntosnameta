import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { UpdateAffiliateProductUseCase } from "../../../../../../usecases/affiliateStore/UpdateAffiliateProduct.usecase";

export class AdminUpdateAffiliateProductRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: UpdateAffiliateProductUseCase
    ) {}

    public static create(usecase: UpdateAffiliateProductUseCase): AdminUpdateAffiliateProductRoute
    {
        return new AdminUpdateAffiliateProductRoute("/admin/store/products/:id", HttpMethod.PUT, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const id = request.params["id"] as string;
                const { name, description, imageUrl, affiliateUrl, displayPrice, categoryId, isActive } = request.body;

                const output = await this.usecase.execute({
                    id,
                    ...(name !== undefined && { name }),
                    ...(description !== undefined && { description }),
                    ...(imageUrl !== undefined && { imageUrl }),
                    ...(affiliateUrl !== undefined && { affiliateUrl }),
                    ...(displayPrice !== undefined && { displayPrice }),
                    ...(categoryId !== undefined && { categoryId }),
                    ...(isActive !== undefined && { isActive }),
                });
                response.status(200).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
