import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { UseCase } from "../usecase";

export type PublishBlogPostInputDto = { id: string; publish: boolean };
export type PublishBlogPostOutputDto = { success: boolean; status: string };

export class PublishBlogPostUseCase implements UseCase<PublishBlogPostInputDto, PublishBlogPostOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): PublishBlogPostUseCase
    {
        return new PublishBlogPostUseCase(blogPostGateway);
    }

    public async execute(input: PublishBlogPostInputDto): Promise<PublishBlogPostOutputDto>
    {
        const post = await this.blogPostGateway.findById(input.id);
        if (!post) throw new Error("Post não encontrado.");

        if (input.publish) {
            post.publish();
        } else {
            post.unpublish();
        }

        await this.blogPostGateway.update(post);
        return { success: true, status: post.getStatus() };
    }
}
