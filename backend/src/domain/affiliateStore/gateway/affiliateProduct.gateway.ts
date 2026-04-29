import { AffiliateProduct } from "../entity/AffiliateProduct.entity";

export interface FindAffiliateProductsFilter {
    categoryId?: string | undefined;
    isActive?: boolean | undefined;
    page?: number | undefined;
    limit?: number | undefined;
}

export interface AffiliateProductGateway {
    save(product: AffiliateProduct): Promise<void>;
    update(product: AffiliateProduct): Promise<void>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<AffiliateProduct | null>;
    findBySlug(slug: string): Promise<AffiliateProduct | null>;
    findAll(filter?: FindAffiliateProductsFilter): Promise<{ products: AffiliateProduct[]; total: number }>;
}
