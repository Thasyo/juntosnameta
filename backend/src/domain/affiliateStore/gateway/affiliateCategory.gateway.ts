import { AffiliateCategory } from "../entity/AffiliateCategory.entity";

export interface AffiliateCategoryGateway {
    save(category: AffiliateCategory): Promise<void>;
    findAll(): Promise<AffiliateCategory[]>;
    findById(id: string): Promise<AffiliateCategory | null>;
    findBySlug(slug: string): Promise<AffiliateCategory | null>;
}
