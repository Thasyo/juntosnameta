import { BlogPost, BlogPostStatus } from "../../src/domain/blog/entity/BlogPost.entity";
import type { BlogPostGateway, FindBlogPostsFilter } from "../../src/domain/blog/gateway/blogPost.gateway";

export class BlogPostGatewayMock implements BlogPostGateway {
    public saveCalled = false;
    public updateCalled = false;
    public deleteCalled = false;
    public savedPost: BlogPost | null = null;
    public postToReturn: BlogPost | null = null;
    public findByIdReturnNull = false;
    public findBySlugReturnNull = false;

    async save(post: BlogPost): Promise<void> {
        this.saveCalled = true;
        this.savedPost = post;
    }

    async update(post: BlogPost): Promise<void> {
        this.updateCalled = true;
        this.savedPost = post;
    }

    async delete(_id: string): Promise<void> {
        this.deleteCalled = true;
    }

    async findById(_id: string): Promise<BlogPost | null> {
        if (this.findByIdReturnNull) return null;
        return this.postToReturn;
    }

    async findBySlug(_slug: string): Promise<BlogPost | null> {
        if (this.findBySlugReturnNull) return null;
        return this.postToReturn;
    }

    async findAll(_filter?: FindBlogPostsFilter): Promise<{ posts: BlogPost[]; total: number }> {
        return {
            posts: this.postToReturn ? [this.postToReturn] : [],
            total: this.postToReturn ? 1 : 0,
        };
    }
}
