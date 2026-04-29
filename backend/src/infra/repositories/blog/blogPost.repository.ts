import type { PrismaClient } from "@prisma/client/extension";
import { BlogPost, BlogPostStatus } from "../../../domain/blog/entity/BlogPost.entity";
import type { BlogPostGateway, FindBlogPostsFilter } from "../../../domain/blog/gateway/blogPost.gateway";

export class BlogPostRepository implements BlogPostGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): BlogPostRepository
    {
        return new BlogPostRepository(prismaClient);
    }

    private toEntity(model: any): BlogPost
    {
        return BlogPost.with({
            id: model.id,
            title: model.title,
            slug: model.slug,
            content: model.content,
            excerpt: model.excerpt ?? undefined,
            coverImageUrl: model.coverImageUrl ?? undefined,
            authorId: model.authorId,
            categoryId: model.categoryId ?? undefined,
            categoryName: model.category?.name,
            status: model.status as BlogPostStatus,
            publishedAt: model.publishedAt?.toISOString(),
            readingTime: model.readingTime ?? undefined,
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }

    public async save(post: BlogPost): Promise<void>
    {
        await this.prismaClient.blogPost.create({
            data: {
                id: post.getId(),
                title: post.getTitle(),
                slug: post.getSlug(),
                content: post.getContent(),
                excerpt: post.getExcerpt(),
                coverImageUrl: post.getCoverImageUrl(),
                authorId: post.getAuthorId(),
                categoryId: post.getCategoryId() ?? null,
                status: post.getStatus(),
                publishedAt: post.getPublishedAt() ? new Date(post.getPublishedAt()!) : null,
                readingTime: post.getReadingTime() ?? null,
            }
        });
    }

    public async update(post: BlogPost): Promise<void>
    {
        await this.prismaClient.blogPost.update({
            where: { id: post.getId() },
            data: {
                title: post.getTitle(),
                slug: post.getSlug(),
                content: post.getContent(),
                excerpt: post.getExcerpt(),
                coverImageUrl: post.getCoverImageUrl(),
                categoryId: post.getCategoryId() ?? null,
                status: post.getStatus(),
                publishedAt: post.getPublishedAt() ? new Date(post.getPublishedAt()!) : null,
                readingTime: post.getReadingTime() ?? null,
                updatedAt: new Date(),
            }
        });
    }

    public async delete(id: string): Promise<void>
    {
        await this.prismaClient.blogPost.delete({ where: { id } });
    }

    public async findById(id: string): Promise<BlogPost | null>
    {
        const model = await this.prismaClient.blogPost.findUnique({
            where: { id },
            include: { category: true }
        });
        return model ? this.toEntity(model) : null;
    }

    public async findBySlug(slug: string): Promise<BlogPost | null>
    {
        const model = await this.prismaClient.blogPost.findUnique({
            where: { slug },
            include: { category: true }
        });
        return model ? this.toEntity(model) : null;
    }

    public async findAll(filter?: FindBlogPostsFilter): Promise<{ posts: BlogPost[]; total: number }>
    {
        const page = filter?.page ?? 1;
        const limit = filter?.limit ?? 10;
        const skip = (page - 1) * limit;

        const where: any = {};
        if (filter?.status) where.status = filter.status;
        if (filter?.categoryId) where.categoryId = filter.categoryId;

        const [records, total] = await Promise.all([
            this.prismaClient.blogPost.findMany({
                where,
                include: { category: true },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prismaClient.blogPost.count({ where }),
        ]);

        return {
            posts: records.map((r: any) => this.toEntity(r)),
            total,
        };
    }
}
