import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { CreateBlogCategoryUseCase } from "../../../../../../usecases/blog/CreateBlogCategory.usecase";

export class AdminCreateBlogCategoryRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CreateBlogCategoryUseCase
    ) {}

    public static create(usecase: CreateBlogCategoryUseCase): AdminCreateBlogCategoryRoute
    {
        return new AdminCreateBlogCategoryRoute("/admin/blog/categories", HttpMethod.POST, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const { name } = request.body;
                const output = await this.usecase.execute({ name });
                response.status(201).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
