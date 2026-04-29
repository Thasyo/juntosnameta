export interface BlogCategory {
    id: string;
    name: string;
    slug: string;
}

export interface BlogPostSummary {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    coverImageUrl?: string;
    categoryId?: string;
    categoryName?: string;
    publishedAt?: string;
    readingTime?: number;
}

export interface BlogPost extends BlogPostSummary {
    content: string;
    authorId: string;
    status: "DRAFT" | "PUBLISHED";
    createdAt: string;
}

export interface BlogPostsResponse {
    posts: BlogPostSummary[];
    total: number;
    page: number;
    limit: number;
}
