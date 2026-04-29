export type AffiliateProductProps = {
    id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl?: string | undefined;
    affiliateUrl: string;
    displayPrice?: number | undefined;
    categoryId?: string | undefined;
    categoryName?: string | undefined;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
};

export type CreateAffiliateProductProps = {
    name: string;
    slug: string;
    description: string;
    imageUrl?: string | undefined;
    affiliateUrl: string;
    displayPrice?: number | undefined;
    categoryId?: string | undefined;
};

export type UpdateAffiliateProductProps = {
    name?: string | undefined;
    slug?: string | undefined;
    description?: string | undefined;
    imageUrl?: string | undefined;
    affiliateUrl?: string | undefined;
    displayPrice?: number | undefined;
    categoryId?: string | undefined;
    isActive?: boolean | undefined;
};

export class AffiliateProduct {
    private constructor(private props: AffiliateProductProps) {}

    public static create(props: CreateAffiliateProductProps): AffiliateProduct
    {
        if (!props.name || props.name.trim().length === 0) {
            throw new Error("O nome do produto não pode ser vazio.");
        }
        if (!props.affiliateUrl || props.affiliateUrl.trim().length === 0) {
            throw new Error("A URL de afiliado não pode ser vazia.");
        }

        return new AffiliateProduct({
            id: crypto.randomUUID().toString(),
            name: props.name.trim(),
            slug: props.slug,
            description: props.description,
            ...(props.imageUrl !== undefined && { imageUrl: props.imageUrl }),
            affiliateUrl: props.affiliateUrl,
            ...(props.displayPrice !== undefined && { displayPrice: props.displayPrice }),
            ...(props.categoryId !== undefined && { categoryId: props.categoryId }),
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    }

    public static with(props: AffiliateProductProps): AffiliateProduct
    {
        return new AffiliateProduct(props);
    }

    public getId() { return this.props.id; }
    public getName() { return this.props.name; }
    public getSlug() { return this.props.slug; }
    public getDescription() { return this.props.description; }
    public getImageUrl() { return this.props.imageUrl; }
    public getAffiliateUrl() { return this.props.affiliateUrl; }
    public getDisplayPrice() { return this.props.displayPrice; }
    public getCategoryId() { return this.props.categoryId; }
    public getCategoryName() { return this.props.categoryName; }
    public getIsActive() { return this.props.isActive; }
    public getCreatedAt() { return this.props.createdAt; }
    public getUpdatedAt() { return this.props.updatedAt; }

    public update(data: UpdateAffiliateProductProps): void
    {
        if (data.name !== undefined) this.props.name = data.name.trim();
        if (data.slug !== undefined) this.props.slug = data.slug;
        if (data.description !== undefined) this.props.description = data.description;
        if (data.imageUrl !== undefined) this.props.imageUrl = data.imageUrl;
        if (data.affiliateUrl !== undefined) this.props.affiliateUrl = data.affiliateUrl;
        if (data.displayPrice !== undefined) this.props.displayPrice = data.displayPrice;
        if (data.categoryId !== undefined) this.props.categoryId = data.categoryId;
        if (data.isActive !== undefined) this.props.isActive = data.isActive;
        this.props.updatedAt = new Date().toISOString();
    }
}
