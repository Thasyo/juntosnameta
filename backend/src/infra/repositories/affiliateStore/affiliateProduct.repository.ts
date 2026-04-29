import type { PrismaClient } from "@prisma/client/extension";
import { AffiliateProduct } from "../../../domain/affiliateStore/entity/AffiliateProduct.entity";
import type { AffiliateProductGateway, FindAffiliateProductsFilter } from "../../../domain/affiliateStore/gateway/affiliateProduct.gateway";

export class AffiliateProductRepository implements AffiliateProductGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): AffiliateProductRepository
    {
        return new AffiliateProductRepository(prismaClient);
    }

    private toEntity(model: any): AffiliateProduct
    {
        return AffiliateProduct.with({
            id: model.id,
            name: model.name,
            slug: model.slug,
            description: model.description,
            ...(model.imageUrl != null && { imageUrl: model.imageUrl }),
            affiliateUrl: model.affiliateUrl,
            ...(model.displayPrice != null && { displayPrice: Number(model.displayPrice) }),
            ...(model.categoryId != null && { categoryId: model.categoryId }),
            ...(model.category?.name != null && { categoryName: model.category.name }),
            isActive: model.isActive,
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }

    public async save(product: AffiliateProduct): Promise<void>
    {
        await this.prismaClient.affiliateProduct.create({
            data: {
                id: product.getId(),
                name: product.getName(),
                slug: product.getSlug(),
                description: product.getDescription(),
                imageUrl: product.getImageUrl() ?? null,
                affiliateUrl: product.getAffiliateUrl(),
                displayPrice: product.getDisplayPrice() ?? null,
                categoryId: product.getCategoryId() ?? null,
                isActive: product.getIsActive(),
            }
        });
    }

    public async update(product: AffiliateProduct): Promise<void>
    {
        await this.prismaClient.affiliateProduct.update({
            where: { id: product.getId() },
            data: {
                name: product.getName(),
                slug: product.getSlug(),
                description: product.getDescription(),
                imageUrl: product.getImageUrl() ?? null,
                affiliateUrl: product.getAffiliateUrl(),
                displayPrice: product.getDisplayPrice() ?? null,
                categoryId: product.getCategoryId() ?? null,
                isActive: product.getIsActive(),
                updatedAt: new Date(),
            }
        });
    }

    public async delete(id: string): Promise<void>
    {
        await this.prismaClient.affiliateProduct.delete({ where: { id } });
    }

    public async findById(id: string): Promise<AffiliateProduct | null>
    {
        const model = await this.prismaClient.affiliateProduct.findUnique({
            where: { id },
            include: { category: true }
        });
        return model ? this.toEntity(model) : null;
    }

    public async findBySlug(slug: string): Promise<AffiliateProduct | null>
    {
        const model = await this.prismaClient.affiliateProduct.findUnique({
            where: { slug },
            include: { category: true }
        });
        return model ? this.toEntity(model) : null;
    }

    public async findAll(filter?: FindAffiliateProductsFilter): Promise<{ products: AffiliateProduct[]; total: number }>
    {
        const page = filter?.page ?? 1;
        const limit = filter?.limit ?? 12;
        const skip = (page - 1) * limit;

        const where: any = {};
        if (filter?.categoryId !== undefined) where.categoryId = filter.categoryId;
        if (filter?.isActive !== undefined) where.isActive = filter.isActive;

        const [records, total] = await Promise.all([
            this.prismaClient.affiliateProduct.findMany({
                where,
                include: { category: true },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prismaClient.affiliateProduct.count({ where }),
        ]);

        return {
            products: records.map((r: any) => this.toEntity(r)),
            total,
        };
    }
}
