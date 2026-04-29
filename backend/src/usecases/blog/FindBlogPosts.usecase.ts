import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { BlogPost, BlogPostStatus } from "../../domain/blog/entity/BlogPost.entity";
import type { UseCase } from "../usecase";

export type FindBlogPostsInputDto = {
    status?: BlogPostStatus | undefined;
    categoryId?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
};

export type FindBlogPostsOutputDto = {
    posts: BlogPost[];
    total: number;
    page: number;
    limit: number;
};

export class FindBlogPostsUseCase implements UseCase<FindBlogPostsInputDto, FindBlogPostsOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): FindBlogPostsUseCase
    {
        return new FindBlogPostsUseCase(blogPostGateway);
    }

    public async execute(input: FindBlogPostsInputDto): Promise<FindBlogPostsOutputDto>
    {
        const page = input.page ?? 1;
        const limit = input.limit ?? 10;

        const filter = {
            ...(input.status !== undefined && { status: input.status }),
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
            page,
            limit,
        };

        const { posts, total } = await this.blogPostGateway.findAll(filter);
        return { posts, total, page, limit };
    }
}
