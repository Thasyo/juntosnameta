import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindAffiliateCategoriesUseCase } from "../../../../../usecases/affiliateStore/FindAffiliateCategories.usecase";

export class FindAffiliateCategoriesRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindAffiliateCategoriesUseCase
    ) {}

    public static create(usecase: FindAffiliateCategoriesUseCase): FindAffiliateCategoriesRoute
    {
        return new FindAffiliateCategoriesRoute("/store/categories", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (_request: Request, response: Response) =>
        {
            try {
                const { categories } = await this.usecase.execute();
                response.status(200).json({
                    categories: categories.map(c => ({
                        id: c.getId(),
                        name: c.getName(),
                        slug: c.getSlug(),
                    }))
                });
            } catch (error) {
                response.status(500).json({ message: (error as Error).message });
            }
        };
    }
}
