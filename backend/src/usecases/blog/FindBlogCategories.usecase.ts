import type { BlogCategoryGateway } from "../../domain/blog/gateway/blogCategory.gateway";
import type { BlogCategory } from "../../domain/blog/entity/BlogCategory.entity";
import type { UseCase } from "../usecase";

export type FindBlogCategoriesOutputDto = { categories: BlogCategory[] };

export class FindBlogCategoriesUseCase implements UseCase<void, FindBlogCategoriesOutputDto>
{
    private constructor(private readonly blogCategoryGateway: BlogCategoryGateway) {}

    public static create(blogCategoryGateway: BlogCategoryGateway): FindBlogCategoriesUseCase
    {
        return new FindBlogCategoriesUseCase(blogCategoryGateway);
    }

    public async execute(): Promise<FindBlogCategoriesOutputDto>
    {
        const categories = await this.blogCategoryGateway.findAll();
        return { categories };
    }
}
