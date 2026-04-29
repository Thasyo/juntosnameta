import { BlogCategory } from "../../domain/blog/entity/BlogCategory.entity";
import type { BlogCategoryGateway } from "../../domain/blog/gateway/blogCategory.gateway";
import type { UseCase } from "../usecase";

export type CreateBlogCategoryInputDto = { name: string };
export type CreateBlogCategoryOutputDto = { id: string; slug: string };

function generateSlug(name: string): string
{
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

export class CreateBlogCategoryUseCase implements UseCase<CreateBlogCategoryInputDto, CreateBlogCategoryOutputDto>
{
    private constructor(private readonly blogCategoryGateway: BlogCategoryGateway) {}

    public static create(blogCategoryGateway: BlogCategoryGateway): CreateBlogCategoryUseCase
    {
        return new CreateBlogCategoryUseCase(blogCategoryGateway);
    }

    public async execute(input: CreateBlogCategoryInputDto): Promise<CreateBlogCategoryOutputDto>
    {
        const slug = generateSlug(input.name);
        const existing = await this.blogCategoryGateway.findBySlug(slug);
        if (existing) throw new Error("Já existe uma categoria com este nome.");

        const category = BlogCategory.create({ name: input.name, slug });
        await this.blogCategoryGateway.save(category);

        return { id: category.getId(), slug: category.getSlug() };
    }
}
