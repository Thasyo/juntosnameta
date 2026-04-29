import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindBlogPostBySlugUseCase } from "../../../../../usecases/blog/FindBlogPostBySlug.usecase";

export class FindBlogPostBySlugRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindBlogPostBySlugUseCase
    ) {}

    public static create(usecase: FindBlogPostBySlugUseCase): FindBlogPostBySlugRoute
    {
        return new FindBlogPostBySlugRoute("/blog/posts/:slug", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const slug = request.params["slug"] as string;
                const { post } = await this.usecase.execute({ slug });

                response.status(200).json({
                    id: post.getId(),
                    title: post.getTitle(),
                    slug: post.getSlug(),
                    content: post.getContent(),
                    excerpt: post.getExcerpt(),
                    coverImageUrl: post.getCoverImageUrl(),
                    categoryId: post.getCategoryId(),
                    categoryName: post.getCategoryName(),
                    authorId: post.getAuthorId(),
                    publishedAt: post.getPublishedAt(),
                    readingTime: post.getReadingTime(),
                    createdAt: post.getCreatedAt(),
                });
            } catch (error) {
                response.status(404).json({ message: (error as Error).message });
            }
        };
    }
}
