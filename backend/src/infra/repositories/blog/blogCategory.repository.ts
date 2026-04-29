import type { PrismaClient } from "@prisma/client/extension";
import { BlogCategory } from "../../../domain/blog/entity/BlogCategory.entity";
import type { BlogCategoryGateway } from "../../../domain/blog/gateway/blogCategory.gateway";

export class BlogCategoryRepository implements BlogCategoryGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): BlogCategoryRepository
    {
        return new BlogCategoryRepository(prismaClient);
    }

    private toEntity(model: any): BlogCategory
    {
        return BlogCategory.with({
            id: model.id,
            name: model.name,
            slug: model.slug,
            createdAt: model.createdAt.toISOString(),
        });
    }

    public async save(category: BlogCategory): Promise<void>
    {
        await this.prismaClient.blogCategory.create({
            data: {
                id: category.getId(),
                name: category.getName(),
                slug: category.getSlug(),
            }
        });
    }

    public async findAll(): Promise<BlogCategory[]>
    {
        const records = await this.prismaClient.blogCategory.findMany({
            orderBy: { name: 'asc' }
        });
        return records.map((r: any) => this.toEntity(r));
    }

    public async findById(id: string): Promise<BlogCategory | null>
    {
        const model = await this.prismaClient.blogCategory.findUnique({ where: { id } });
        return model ? this.toEntity(model) : null;
    }

    public async findBySlug(slug: string): Promise<BlogCategory | null>
    {
        const model = await this.prismaClient.blogCategory.findUnique({ where: { slug } });
        return model ? this.toEntity(model) : null;
    }
}
