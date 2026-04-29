import { describe, it, expect, beforeEach } from "@jest/globals";
import { CreateBlogPostUseCase } from "../../../src/usecases/blog/CreateBlogPost.usecase";
import { BlogPostGatewayMock } from "../../mocks/BlogPostGatewayMock";

describe("CreateBlogPostUseCase", () => {
    let useCase: CreateBlogPostUseCase;
    let blogPostGateway: BlogPostGatewayMock;

    const validInput = {
        title: "Como investir em tesouro direto",
        content: "<p>Conteúdo do artigo...</p>",
        authorId: "admin-123",
    };

    beforeEach(() => {
        blogPostGateway = new BlogPostGatewayMock();
        useCase = CreateBlogPostUseCase.create(blogPostGateway);
    });

    it("should create a blog post and return id and slug", async () => {
        const result = await useCase.execute(validInput);

        expect(result.id).toBeDefined();
        expect(result.slug).toContain("como-investir-em-tesouro-direto");
        expect(blogPostGateway.saveCalled).toBe(true);
    });

    it("should save post with DRAFT status", async () => {
        await useCase.execute(validInput);

        expect(blogPostGateway.savedPost?.getStatus()).toBe("DRAFT");
    });

    it("should set author id correctly", async () => {
        await useCase.execute(validInput);

        expect(blogPostGateway.savedPost?.getAuthorId()).toBe("admin-123");
    });

    it("should throw when title is empty", async () => {
        await expect(useCase.execute({ ...validInput, title: "" }))
            .rejects
            .toThrow("título");
    });

    it("should throw when content is empty", async () => {
        await expect(useCase.execute({ ...validInput, content: "" }))
            .rejects
            .toThrow("conteúdo");
    });

    it("should generate unique slug using timestamp", async () => {
        const result1 = await useCase.execute(validInput);
        await new Promise(r => setTimeout(r, 5));
        const result2 = await useCase.execute(validInput);

        expect(result1.slug).not.toBe(result2.slug);
    });
});
