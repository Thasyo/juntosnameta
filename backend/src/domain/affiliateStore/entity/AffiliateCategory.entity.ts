export type AffiliateCategoryProps = {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
};

export type CreateAffiliateCategoryProps = {
    name: string;
    slug: string;
};

export class AffiliateCategory {
    private constructor(private props: AffiliateCategoryProps) {}

    public static create(props: CreateAffiliateCategoryProps): AffiliateCategory
    {
        return new AffiliateCategory({
            id: crypto.randomUUID().toString(),
            name: props.name,
            slug: props.slug,
            createdAt: new Date().toISOString(),
        });
    }

    public static with(props: AffiliateCategoryProps): AffiliateCategory
    {
        return new AffiliateCategory(props);
    }

    public getId() { return this.props.id; }
    public getName() { return this.props.name; }
    public getSlug() { return this.props.slug; }
    public getCreatedAt() { return this.props.createdAt; }
}
