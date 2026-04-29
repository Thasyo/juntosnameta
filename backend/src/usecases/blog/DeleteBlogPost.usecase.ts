import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { UseCase } from "../usecase";

export type DeleteBlogPostInputDto = { id: string };
export type DeleteBlogPostOutputDto = { success: boolean };

export class DeleteBlogPostUseCase implements UseCase<DeleteBlogPostInputDto, DeleteBlogPostOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): DeleteBlogPostUseCase
    {
        return new DeleteBlogPostUseCase(blogPostGateway);
    }

    public async execute(input: DeleteBlogPostInputDto): Promise<DeleteBlogPostOutputDto>
    {
        const post = await this.blogPostGateway.findById(input.id);
        if (!post) throw new Error("Post não encontrado.");

        await this.blogPostGateway.delete(input.id);
        return { success: true };
    }
}
