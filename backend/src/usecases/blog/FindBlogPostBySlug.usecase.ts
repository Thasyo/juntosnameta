import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { BlogPost } from "../../domain/blog/entity/BlogPost.entity";
import type { UseCase } from "../usecase";

export type FindBlogPostBySlugInputDto = { slug: string };
export type FindBlogPostBySlugOutputDto = { post: BlogPost };

export class FindBlogPostBySlugUseCase implements UseCase<FindBlogPostBySlugInputDto, FindBlogPostBySlugOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): FindBlogPostBySlugUseCase
    {
        return new FindBlogPostBySlugUseCase(blogPostGateway);
    }

    public async execute(input: FindBlogPostBySlugInputDto): Promise<FindBlogPostBySlugOutputDto>
    {
        const post = await this.blogPostGateway.findBySlug(input.slug);
        if (!post || !post.isPublished()) throw new Error("Post não encontrado.");

        return { post };
    }
}
