import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { PublishBlogPostUseCase } from "../../../../../../usecases/blog/PublishBlogPost.usecase";

export class AdminPublishBlogPostRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: PublishBlogPostUseCase
    ) {}

    public static create(usecase: PublishBlogPostUseCase): AdminPublishBlogPostRoute
    {
        return new AdminPublishBlogPostRoute("/admin/blog/posts/:id/publish", HttpMethod.PUT, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const id = request.params["id"] as string;
                const { publish } = request.body as { publish: boolean };

                const output = await this.usecase.execute({ id, publish: publish !== false });
                response.status(200).json(output);
            } catch (error) {
                response.status(400).json({ message: (error as Error).message });
            }
        };
    }
}
