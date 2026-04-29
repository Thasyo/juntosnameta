import { BlogPost, BlogPostStatus } from "../entity/BlogPost.entity";

export interface FindBlogPostsFilter {
    status?: BlogPostStatus | undefined;
    categoryId?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
}

export interface BlogPostGateway {
    save(post: BlogPost): Promise<void>;
    update(post: BlogPost): Promise<void>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<BlogPost | null>;
    findBySlug(slug: string): Promise<BlogPost | null>;
    findAll(filter?: FindBlogPostsFilter): Promise<{ posts: BlogPost[]; total: number }>;
}
