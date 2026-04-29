import { AffiliateProduct } from "../../domain/affiliateStore/entity/AffiliateProduct.entity";
import type { AffiliateProductGateway } from "../../domain/affiliateStore/gateway/affiliateProduct.gateway";
import type { UseCase } from "../usecase";

export type CreateAffiliateProductInputDto = {
    name: string;
    description: string;
    imageUrl?: string | undefined;
    affiliateUrl: string;
    displayPrice?: number | undefined;
    categoryId?: string | undefined;
};

export type CreateAffiliateProductOutputDto = { id: string; slug: string };

function generateSlug(name: string): string
{
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") + `-${Date.now()}`;
}

export class CreateAffiliateProductUseCase implements UseCase<CreateAffiliateProductInputDto, CreateAffiliateProductOutputDto>
{
    private constructor(private readonly affiliateProductGateway: AffiliateProductGateway) {}

    public static create(affiliateProductGateway: AffiliateProductGateway): CreateAffiliateProductUseCase
    {
        return new CreateAffiliateProductUseCase(affiliateProductGateway);
    }

    public async execute(input: CreateAffiliateProductInputDto): Promise<CreateAffiliateProductOutputDto>
    {
        const slug = generateSlug(input.name);

        const product = AffiliateProduct.create({
            name: input.name,
            slug,
            description: input.description,
            ...(input.imageUrl !== undefined && { imageUrl: input.imageUrl }),
            affiliateUrl: input.affiliateUrl,
            ...(input.displayPrice !== undefined && { displayPrice: input.displayPrice }),
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
        });

        await this.affiliateProductGateway.save(product);
        return { id: product.getId(), slug: product.getSlug() };
    }
}
