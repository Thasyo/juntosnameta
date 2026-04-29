import { AffiliateCategory } from "../../domain/affiliateStore/entity/AffiliateCategory.entity";
import type { AffiliateCategoryGateway } from "../../domain/affiliateStore/gateway/affiliateCategory.gateway";
import type { UseCase } from "../usecase";

export type CreateAffiliateCategoryInputDto = { name: string };
export type CreateAffiliateCategoryOutputDto = { id: string; slug: string };

function generateSlug(name: string): string
{
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

export class CreateAffiliateCategoryUseCase implements UseCase<CreateAffiliateCategoryInputDto, CreateAffiliateCategoryOutputDto>
{
    private constructor(private readonly affiliateCategoryGateway: AffiliateCategoryGateway) {}

    public static create(affiliateCategoryGateway: AffiliateCategoryGateway): CreateAffiliateCategoryUseCase
    {
        return new CreateAffiliateCategoryUseCase(affiliateCategoryGateway);
    }

    public async execute(input: CreateAffiliateCategoryInputDto): Promise<CreateAffiliateCategoryOutputDto>
    {
        const slug = generateSlug(input.name);
        const existing = await this.affiliateCategoryGateway.findBySlug(slug);
        if (existing) throw new Error("Já existe uma categoria com este nome.");

        const category = AffiliateCategory.create({ name: input.name, slug });
        await this.affiliateCategoryGateway.save(category);

        return { id: category.getId(), slug: category.getSlug() };
    }
}
