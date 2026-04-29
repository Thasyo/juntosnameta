import type { AffiliateProductGateway } from "../../domain/affiliateStore/gateway/affiliateProduct.gateway";
import type { UseCase } from "../usecase";

export type UpdateAffiliateProductInputDto = {
    id: string;
    name?: string | undefined;
    description?: string | undefined;
    imageUrl?: string | undefined;
    affiliateUrl?: string | undefined;
    displayPrice?: number | undefined;
    categoryId?: string | undefined;
    isActive?: boolean | undefined;
};

export type UpdateAffiliateProductOutputDto = { success: boolean };

export class UpdateAffiliateProductUseCase implements UseCase<UpdateAffiliateProductInputDto, UpdateAffiliateProductOutputDto>
{
    private constructor(private readonly affiliateProductGateway: AffiliateProductGateway) {}

    public static create(affiliateProductGateway: AffiliateProductGateway): UpdateAffiliateProductUseCase
    {
        return new UpdateAffiliateProductUseCase(affiliateProductGateway);
    }

    public async execute(input: UpdateAffiliateProductInputDto): Promise<UpdateAffiliateProductOutputDto>
    {
        const product = await this.affiliateProductGateway.findById(input.id);
        if (!product) throw new Error("Produto não encontrado.");

        product.update({
            ...(input.name !== undefined && { name: input.name }),
            ...(input.description !== undefined && { description: input.description }),
            ...(input.imageUrl !== undefined && { imageUrl: input.imageUrl }),
            ...(input.affiliateUrl !== undefined && { affiliateUrl: input.affiliateUrl }),
            ...(input.displayPrice !== undefined && { displayPrice: input.displayPrice }),
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
            ...(input.isActive !== undefined && { isActive: input.isActive }),
        });

        await this.affiliateProductGateway.update(product);
        return { success: true };
    }
}
