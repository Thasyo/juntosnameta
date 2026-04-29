import { describe, it, expect, beforeEach } from "@jest/globals";
import { PublishBlogPostUseCase } from "../../../src/usecases/blog/PublishBlogPost.usecase";
import { BlogPostGatewayMock } from "../../mocks/BlogPostGatewayMock";
import { BlogPost } from "../../../src/domain/blog/entity/BlogPost.entity";

describe("PublishBlogPostUseCase", () => {
    let useCase: PublishBlogPostUseCase;
    let blogPostGateway: BlogPostGatewayMock;

    const draftPost = BlogPost.with({
        id: "post-123",
        title: "Título do post",
        slug: "titulo-do-post",
        content: "<p>Conteúdo</p>",
        authorId: "admin-123",
        status: "DRAFT",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });

    beforeEach(() => {
        blogPostGateway = new BlogPostGatewayMock();
        blogPostGateway.postToReturn = draftPost;
        useCase = PublishBlogPostUseCase.create(blogPostGateway);
    });

    it("should publish a draft post", async () => {
        const result = await useCase.execute({ id: "post-123", publish: true });

        expect(result.success).toBe(true);
        expect(result.status).toBe("PUBLISHED");
        expect(blogPostGateway.updateCalled).toBe(true);
    });

    it("should unpublish a post when publish=false", async () => {
        const publishedPost = BlogPost.with({
            ...draftPost["props" as any],
            status: "PUBLISHED",
            publishedAt: new Date().toISOString(),
        });
        blogPostGateway.postToReturn = publishedPost;

        const result = await useCase.execute({ id: "post-123", publish: false });

        expect(result.success).toBe(true);
        expect(result.status).toBe("DRAFT");
    });

    it("should throw when post does not exist", async () => {
        blogPostGateway.findByIdReturnNull = true;

        await expect(useCase.execute({ id: "nonexistent", publish: true }))
            .rejects
            .toThrow("não encontrado");
    });
});
