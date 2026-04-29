import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../../route";
import { FindBlogPostsUseCase } from "../../../../../../usecases/blog/FindBlogPosts.usecase";
import type { BlogPostStatus } from "../../../../../../domain/blog/entity/BlogPost.entity";

export class AdminFindBlogPostsRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: FindBlogPostsUseCase
    ) {}

    public static create(usecase: FindBlogPostsUseCase): AdminFindBlogPostsRoute
    {
        return new AdminFindBlogPostsRoute("/admin/blog/posts", HttpMethod.GET, usecase);
    }

    public getPath() { return this.path; }
    public getHttpMethod() { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try {
                const page = Number(request.query["page"]) || 1;
                const limit = Number(request.query["limit"]) || 10;
                const rawStatus = request.query["status"] as string | undefined;
                const categoryId = request.query["categoryId"] as string | undefined;

                const validStatuses: BlogPostStatus[] = ["DRAFT", "PUBLISHED"];
                const status = rawStatus && validStatuses.includes(rawStatus as BlogPostStatus)
                    ? (rawStatus as BlogPostStatus)
                    : undefined;

                const output = await this.usecase.execute({
                    ...(status !== undefined && { status }),
                    ...(categoryId !== undefined && { categoryId }),
                    page,
                    limit,
                });

                response.status(200).json({
                    posts: output.posts.map(p => ({
                        id: p.getId(),
                        title: p.getTitle(),
                        slug: p.getSlug(),
                        excerpt: p.getExcerpt(),
                        coverImageUrl: p.getCoverImageUrl(),
                        categoryId: p.getCategoryId(),
                        categoryName: p.getCategoryName(),
                        status: p.getStatus(),
                        publishedAt: p.getPublishedAt(),
                        readingTime: p.getReadingTime(),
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
