import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindAffiliateProductByIdUseCase } from "../../../../../usecases/affiliateStore/FindAffiliateProductById.usecase";

export class FindAffiliateProductByIdRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindAffiliateProductByIdUseCase
    ) {}

    public static create(usecase: FindAffiliateProductByIdUseCase): FindAffiliateProductByIdRoute
    {
        return new FindAffiliateProductByIdRoute("/store/products/:id", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const id = request.params["id"] as string;
                const { product } = await this.usecase.execute({ id });

                response.status(200).json({
                    id: product.getId(),
                    name: product.getName(),
                    slug: product.getSlug(),
                    description: product.getDescription(),
                    imageUrl: product.getImageUrl(),
                    affiliateUrl: product.getAffiliateUrl(),
                    displayPrice: product.getDisplayPrice(),
                    categoryId: product.getCategoryId(),
                    categoryName: product.getCategoryName(),
                });
            } catch (error) {
                response.status(404).json({ message: (error as Error).message });
            }
        };
    }
}
