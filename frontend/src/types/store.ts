export interface AffiliateCategory {
    id: string;
    name: string;
    slug: string;
}

export interface AffiliateProduct {
    id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl?: string;
    affiliateUrl: string;
    displayPrice?: number;
    categoryId?: string;
    categoryName?: string;
    isActive?: boolean;
    createdAt?: string;
}

export interface AffiliateProductsResponse {
    products: AffiliateProduct[];
    total: number;
    page: number;
    limit: number;
}
