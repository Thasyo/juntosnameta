export type BlogPostStatus = "DRAFT" | "PUBLISHED";

export type BlogPostProps = {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt?: string | undefined;
    coverImageUrl?: string | undefined;
    authorId: string;
    categoryId?: string | undefined;
    categoryName?: string | undefined;
    status: BlogPostStatus;
    publishedAt?: string | undefined;
    readingTime?: number | undefined;
    createdAt: string;
    updatedAt: string;
};

export type CreateBlogPostProps = {
    title: string;
    slug: string;
    content: string;
    excerpt?: string | undefined;
    coverImageUrl?: string | undefined;
    authorId: string;
    categoryId?: string | undefined;
    readingTime?: number | undefined;
};

export type UpdateBlogPostProps = {
    title?: string | undefined;
    slug?: string | undefined;
    content?: string | undefined;
    excerpt?: string | undefined;
    coverImageUrl?: string | undefined;
    categoryId?: string | undefined;
    readingTime?: number | undefined;
};

export class BlogPost {
    private constructor(private props: BlogPostProps) {}

    public static create(props: CreateBlogPostProps): BlogPost
    {
        if (!props.title || props.title.trim().length === 0) {
            throw new Error("O título do post não pode ser vazio.");
        }
        if (!props.content || props.content.trim().length === 0) {
            throw new Error("O conteúdo do post não pode ser vazio.");
        }

        return new BlogPost({
            id: crypto.randomUUID().toString(),
            title: props.title.trim(),
            slug: props.slug,
            content: props.content,
            ...(props.excerpt !== undefined && { excerpt: props.excerpt }),
            ...(props.coverImageUrl !== undefined && { coverImageUrl: props.coverImageUrl }),
            authorId: props.authorId,
            ...(props.categoryId !== undefined && { categoryId: props.categoryId }),
            status: "DRAFT",
            ...(props.readingTime !== undefined && { readingTime: props.readingTime }),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    }

    public static with(props: BlogPostProps): BlogPost
    {
        return new BlogPost(props);
    }

    public getId() { return this.props.id; }
    public getTitle() { return this.props.title; }
    public getSlug() { return this.props.slug; }
    public getContent() { return this.props.content; }
    public getExcerpt() { return this.props.excerpt; }
    public getCoverImageUrl() { return this.props.coverImageUrl; }
    public getAuthorId() { return this.props.authorId; }
    public getCategoryId() { return this.props.categoryId; }
    public getCategoryName() { return this.props.categoryName; }
    public getStatus() { return this.props.status; }
    public getPublishedAt() { return this.props.publishedAt; }
    public getReadingTime() { return this.props.readingTime; }
    public getCreatedAt() { return this.props.createdAt; }
    public getUpdatedAt() { return this.props.updatedAt; }

    public isPublished(): boolean
    {
        return this.props.status === "PUBLISHED";
    }

    public publish(): void
    {
        if (this.props.status === "PUBLISHED") {
            throw new Error("Post já está publicado.");
        }
        this.props.status = "PUBLISHED";
        this.props.publishedAt = new Date().toISOString();
        this.props.updatedAt = new Date().toISOString();
    }

    public unpublish(): void
    {
        this.props.status = "DRAFT";
        delete this.props.publishedAt;
        this.props.updatedAt = new Date().toISOString();
    }

    public update(data: UpdateBlogPostProps): void
    {
        if (data.title !== undefined) this.props.title = data.title.trim();
        if (data.slug !== undefined) this.props.slug = data.slug;
        if (data.content !== undefined) this.props.content = data.content;
        if (data.excerpt !== undefined) this.props.excerpt = data.excerpt;
        if (data.coverImageUrl !== undefined) this.props.coverImageUrl = data.coverImageUrl;
        if (data.categoryId !== undefined) this.props.categoryId = data.categoryId;
        if (data.readingTime !== undefined) this.props.readingTime = data.readingTime;
        this.props.updatedAt = new Date().toISOString();
    }
}
