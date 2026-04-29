import type { PrismaClient } from "@prisma/client/extension";
import { AffiliateCategory } from "../../../domain/affiliateStore/entity/AffiliateCategory.entity";
import type { AffiliateCategoryGateway } from "../../../domain/affiliateStore/gateway/affiliateCategory.gateway";

export class AffiliateCategoryRepository implements AffiliateCategoryGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): AffiliateCategoryRepository
    {
        return new AffiliateCategoryRepository(prismaClient);
    }

    private toEntity(model: any): AffiliateCategory
    {
        return AffiliateCategory.with({
            id: model.id,
            name: model.name,
            slug: model.slug,
            createdAt: model.createdAt.toISOString(),
        });
    }

    public async save(category: AffiliateCategory): Promise<void>
    {
        await this.prismaClient.affiliateCategory.create({
            data: {
                id: category.getId(),
                name: category.getName(),
                slug: category.getSlug(),
            }
        });
    }

    public async findAll(): Promise<AffiliateCategory[]>
    {
        const records = await this.prismaClient.affiliateCategory.findMany({
            orderBy: { name: 'asc' }
        });
        return records.map((r: any) => this.toEntity(r));
    }

    public async findById(id: string): Promise<AffiliateCategory | null>
    {
        const model = await this.prismaClient.affiliateCategory.findUnique({ where: { id } });
        return model ? this.toEntity(model) : null;
    }

    public async findBySlug(slug: string): Promise<AffiliateCategory | null>
    {
        const model = await this.prismaClient.affiliateCategory.findUnique({ where: { slug } });
        return model ? this.toEntity(model) : null;
    }
}
