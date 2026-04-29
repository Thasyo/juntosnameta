import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { CreateBlogPostUseCase } from "../../../../../../usecases/blog/CreateBlogPost.usecase";

export class AdminCreateBlogPostRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CreateBlogPostUseCase
    ) {}

    public static create(usecase: CreateBlogPostUseCase): AdminCreateBlogPostRoute
    {
        return new AdminCreateBlogPostRoute("/admin/blog/posts", HttpMethod.POST, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const authorId = (request as any).userId;
                const { title, content, excerpt, coverImageUrl, categoryId, readingTime } = request.body;

                const output = await this.usecase.execute({
                    title, content, excerpt, coverImageUrl, authorId, categoryId, readingTime
                });

                response.status(201).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
