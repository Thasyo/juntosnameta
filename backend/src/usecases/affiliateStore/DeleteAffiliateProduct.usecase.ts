import type { AffiliateProductGateway } from "../../domain/affiliateStore/gateway/affiliateProduct.gateway";
import type { UseCase } from "../usecase";

export type DeleteAffiliateProductInputDto = { id: string };
export type DeleteAffiliateProductOutputDto = { success: boolean };

export class DeleteAffiliateProductUseCase implements UseCase<DeleteAffiliateProductInputDto, DeleteAffiliateProductOutputDto>
{
    private constructor(private readonly affiliateProductGateway: AffiliateProductGateway) {}

    public static create(affiliateProductGateway: AffiliateProductGateway): DeleteAffiliateProductUseCase
    {
        return new DeleteAffiliateProductUseCase(affiliateProductGateway);
    }

    public async execute(input: DeleteAffiliateProductInputDto): Promise<DeleteAffiliateProductOutputDto>
    {
        const product = await this.affiliateProductGateway.findById(input.id);
        if (!product) throw new Error("Produto não encontrado.");

        await this.affiliateProductGateway.delete(input.id);
        return { success: true };
    }
}
