import type { AffiliateCategoryGateway } from "../../domain/affiliateStore/gateway/affiliateCategory.gateway";
import type { AffiliateCategory } from "../../domain/affiliateStore/entity/AffiliateCategory.entity";
import type { UseCase } from "../usecase";

export type FindAffiliateCategoriesOutputDto = { categories: AffiliateCategory[] };

export class FindAffiliateCategoriesUseCase implements UseCase<void, FindAffiliateCategoriesOutputDto>
{
    private constructor(private readonly affiliateCategoryGateway: AffiliateCategoryGateway) {}

    public static create(affiliateCategoryGateway: AffiliateCategoryGateway): FindAffiliateCategoriesUseCase
    {
        return new FindAffiliateCategoriesUseCase(affiliateCategoryGateway);
    }

    public async execute(): Promise<FindAffiliateCategoriesOutputDto>
    {
        const categories = await this.affiliateCategoryGateway.findAll();
        return { categories };
    }
}
