import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { UseCase } from "../usecase";

export type UpdateBlogPostInputDto = {
    id: string;
    title?: string | undefined;
    content?: string | undefined;
    excerpt?: string | undefined;
    coverImageUrl?: string | undefined;
    categoryId?: string | undefined;
    readingTime?: number | undefined;
};

export type UpdateBlogPostOutputDto = {
    success: boolean;
};

export class UpdateBlogPostUseCase implements UseCase<UpdateBlogPostInputDto, UpdateBlogPostOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): UpdateBlogPostUseCase
    {
        return new UpdateBlogPostUseCase(blogPostGateway);
    }

    public async execute(input: UpdateBlogPostInputDto): Promise<UpdateBlogPostOutputDto>
    {
        const post = await this.blogPostGateway.findById(input.id);
        if (!post) throw new Error("Post não encontrado.");

        post.update({
            ...(input.title !== undefined && { title: input.title }),
            ...(input.content !== undefined && { content: input.content }),
            ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
            ...(input.coverImageUrl !== undefined && { coverImageUrl: input.coverImageUrl }),
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
            ...(input.readingTime !== undefined && { readingTime: input.readingTime }),
        });

        await this.blogPostGateway.update(post);
        return { success: true };
    }
}
