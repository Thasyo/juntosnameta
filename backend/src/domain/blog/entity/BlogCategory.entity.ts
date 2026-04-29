export type BlogCategoryProps = {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
};

export type CreateBlogCategoryProps = {
    name: string;
    slug: string;
};

export class BlogCategory {
    private constructor(private props: BlogCategoryProps) {}

    public static create(props: CreateBlogCategoryProps): BlogCategory
    {
        return new BlogCategory({
            id: crypto.randomUUID().toString(),
            name: props.name,
            slug: props.slug,
            createdAt: new Date().toISOString(),
        });
    }

    public static with(props: BlogCategoryProps): BlogCategory
    {
        return new BlogCategory(props);
    }

    public getId() { return this.props.id; }
    public getName() { return this.props.name; }
    public getSlug() { return this.props.slug; }
    public getCreatedAt() { return this.props.createdAt; }
}
