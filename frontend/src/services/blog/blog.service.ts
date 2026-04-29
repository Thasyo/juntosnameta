import { api } from "../api";
import type { BlogPost, BlogPostsResponse, BlogCategory } from "../../types/blog";

export const blogService = {
    getPosts: async (params?: { page?: number; limit?: number; categoryId?: string }): Promise<BlogPostsResponse> => {
        const query = new URLSearchParams();
        if (params?.page) query.set("page", String(params.page));
        if (params?.limit) query.set("limit", String(params.limit));
        if (params?.categoryId) query.set("categoryId", params.categoryId);
        return api.get(`/blog/posts?${query.toString()}`);
    },

    getPostBySlug: async (slug: string): Promise<BlogPost> => {
        return api.get(`/blog/posts/${slug}`);
    },

    getCategories: async (): Promise<{ categories: BlogCategory[] }> => {
        return api.get("/blog/categories");
    },
};

export const adminBlogService = {
    getAllPosts: async (params?: { page?: number; limit?: number; status?: string }): Promise<BlogPostsResponse> => {
        const query = new URLSearchParams();
        if (params?.page) query.set("page", String(params.page));
        if (params?.limit) query.set("limit", String(params.limit));
        if (params?.status) query.set("status", params.status);
        return api.get(`/admin/blog/posts?${query.toString()}`);
    },

    createPost: async (data: {
        title: string;
        content: string;
        excerpt?: string;
        coverImageUrl?: string;
        categoryId?: string;
        readingTime?: number;
    }): Promise<{ id: string; slug: string }> => {
        return api.post("/admin/blog/posts", data);
    },

    updatePost: async (id: string, data: Partial<{
        title: string;
        content: string;
        excerpt: string;
        coverImageUrl: string;
        categoryId: string;
        readingTime: number;
    }>): Promise<{ success: boolean }> => {
        return api.put(`/admin/blog/posts/${id}`, data);
    },

    deletePost: async (id: string): Promise<{ success: boolean }> => {
        return api.delete(`/admin/blog/posts/${id}`, { data: {} });
    },

    publishPost: async (id: string, publish: boolean): Promise<{ success: boolean; status: string }> => {
        return api.put(`/admin/blog/posts/${id}/publish`, { publish });
    },

    createCategory: async (name: string): Promise<{ id: string; slug: string }> => {
        return api.post("/admin/blog/categories", { name });
    },
};
