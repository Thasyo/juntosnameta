import type { AffiliateProductGateway } from "../../domain/affiliateStore/gateway/affiliateProduct.gateway";
import type { AffiliateProduct } from "../../domain/affiliateStore/entity/AffiliateProduct.entity";
import type { UseCase } from "../usecase";

export type FindAffiliateProductByIdInputDto = { id: string };
export type FindAffiliateProductByIdOutputDto = { product: AffiliateProduct };

export class FindAffiliateProductByIdUseCase implements UseCase<FindAffiliateProductByIdInputDto, FindAffiliateProductByIdOutputDto>
{
    private constructor(private readonly affiliateProductGateway: AffiliateProductGateway) {}

    public static create(affiliateProductGateway: AffiliateProductGateway): FindAffiliateProductByIdUseCase
    {
        return new FindAffiliateProductByIdUseCase(affiliateProductGateway);
    }

    public async execute(input: FindAffiliateProductByIdInputDto): Promise<FindAffiliateProductByIdOutputDto>
    {
        const product = await this.affiliateProductGateway.findById(input.id);
        if (!product) throw new Error("Produto não encontrado.");

        return { product };
    }
}
