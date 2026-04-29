import { BlogPost } from "../../domain/blog/entity/BlogPost.entity";
import type { BlogPostGateway } from "../../domain/blog/gateway/blogPost.gateway";
import type { UseCase } from "../usecase";

export type CreateBlogPostInputDto = {
    title: string;
    content: string;
    excerpt?: string | undefined;
    coverImageUrl?: string | undefined;
    authorId: string;
    categoryId?: string | undefined;
    readingTime?: number | undefined;
};

export type CreateBlogPostOutputDto = {
    id: string;
    slug: string;
};

function generateSlug(title: string): string
{
    return title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

export class CreateBlogPostUseCase implements UseCase<CreateBlogPostInputDto, CreateBlogPostOutputDto>
{
    private constructor(private readonly blogPostGateway: BlogPostGateway) {}

    public static create(blogPostGateway: BlogPostGateway): CreateBlogPostUseCase
    {
        return new CreateBlogPostUseCase(blogPostGateway);
    }

    public async execute(input: CreateBlogPostInputDto): Promise<CreateBlogPostOutputDto>
    {
        const baseSlug = generateSlug(input.title);
        const slug = `${baseSlug}-${Date.now()}`;

        const post = BlogPost.create({
            title: input.title,
            slug,
            content: input.content,
            ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
            ...(input.coverImageUrl !== undefined && { coverImageUrl: input.coverImageUrl }),
            authorId: input.authorId,
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
            ...(input.readingTime !== undefined && { readingTime: input.readingTime }),
        });

        await this.blogPostGateway.save(post);

        return { id: post.getId(), slug: post.getSlug() };
    }
}
