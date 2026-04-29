import type { AffiliateProductGateway } from "../../domain/affiliateStore/gateway/affiliateProduct.gateway";
import type { AffiliateProduct } from "../../domain/affiliateStore/entity/AffiliateProduct.entity";
import type { UseCase } from "../usecase";

export type FindAffiliateProductsInputDto = {
    categoryId?: string | undefined;
    isActive?: boolean | undefined;
    page?: number | undefined;
    limit?: number | undefined;
};

export type FindAffiliateProductsOutputDto = {
    products: AffiliateProduct[];
    total: number;
    page: number;
    limit: number;
};

export class FindAffiliateProductsUseCase implements UseCase<FindAffiliateProductsInputDto, FindAffiliateProductsOutputDto>
{
    private constructor(private readonly affiliateProductGateway: AffiliateProductGateway) {}

    public static create(affiliateProductGateway: AffiliateProductGateway): FindAffiliateProductsUseCase
    {
        return new FindAffiliateProductsUseCase(affiliateProductGateway);
    }

    public async execute(input: FindAffiliateProductsInputDto): Promise<FindAffiliateProductsOutputDto>
    {
        const page = input.page ?? 1;
        const limit = input.limit ?? 12;

        const filter = {
            ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
            ...(input.isActive !== undefined && { isActive: input.isActive }),
            page,
            limit,
        };

        const { products, total } = await this.affiliateProductGateway.findAll(filter);
        return { products, total, page, limit };
    }
}
