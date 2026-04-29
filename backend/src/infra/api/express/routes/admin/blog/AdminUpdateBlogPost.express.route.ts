import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { UpdateBlogPostUseCase } from "../../../../../../usecases/blog/UpdateBlogPost.usecase";

export class AdminUpdateBlogPostRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: UpdateBlogPostUseCase
    ) {}

    public static create(usecase: UpdateBlogPostUseCase): AdminUpdateBlogPostRoute
    {
        return new AdminUpdateBlogPostRoute("/admin/blog/posts/:id", HttpMethod.PUT, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const id = request.params["id"] as string;
                const { title, content, excerpt, coverImageUrl, categoryId, readingTime } = request.body;

                const output = await this.usecase.execute({
                    id,
                    ...(title !== undefined && { title }),
                    ...(content !== undefined && { content }),
                    ...(excerpt !== undefined && { excerpt }),
                    ...(coverImageUrl !== undefined && { coverImageUrl }),
                    ...(categoryId !== undefined && { categoryId }),
                    ...(readingTime !== undefined && { readingTime }),
                });
                response.status(200).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
