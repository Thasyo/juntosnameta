import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { FindAffiliateProductsUseCase } from "../../../../../../usecases/affiliateStore/FindAffiliateProducts.usecase";

export class AdminFindAffiliateProductsRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindAffiliateProductsUseCase
    ) {}

    public static create(usecase: FindAffiliateProductsUseCase): AdminFindAffiliateProductsRoute
    {
        return new AdminFindAffiliateProductsRoute("/admin/store/products", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const page = Number(request.query["page"]) || 1;
                const limit = Number(request.query["limit"]) || 12;
                const categoryId = request.query["categoryId"] as string | undefined;

                const output = await this.usecase.execute({
                    ...(categoryId !== undefined && { categoryId }),
                    page,
                    limit,
                });
                response.status(200).json({
                    products: output.products.map(p => ({
                        id: p.getId(),
                        name: p.getName(),
                        slug: p.getSlug(),
                        description: p.getDescription(),
                        imageUrl: p.getImageUrl(),
                        affiliateUrl: p.getAffiliateUrl(),
                        displayPrice: p.getDisplayPrice(),
                        categoryId: p.getCategoryId(),
                        categoryName: p.getCategoryName(),
                        isActive: p.getIsActive(),
                        createdAt: p.getCreatedAt(),
                    })),
                    total: output.total,
                    page: output.page,
                    limit: output.limit,
                });
            } catch (error) {
                response.status(500).json({ message: (error as Error).message });
            }
        };
    }
}
