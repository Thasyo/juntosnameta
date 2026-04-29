import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindBlogCategoriesUseCase } from "../../../../../usecases/blog/FindBlogCategories.usecase";

export class FindBlogCategoriesRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindBlogCategoriesUseCase
    ) {}

    public static create(usecase: FindBlogCategoriesUseCase): FindBlogCategoriesRoute
    {
        return new FindBlogCategoriesRoute("/blog/categories", HttpMethod.GET, usecase);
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
