import { api } from "../api";
import type { AffiliateProduct, AffiliateProductsResponse, AffiliateCategory } from "../../types/store";

export const storeService = {
    getProducts: async (params?: { page?: number; limit?: number; categoryId?: string }): Promise<AffiliateProductsResponse> => {
        const query = new URLSearchParams();
        if (params?.page) query.set("page", String(params.page));
        if (params?.limit) query.set("limit", String(params.limit));
        if (params?.categoryId) query.set("categoryId", params.categoryId);
        return api.get(`/store/products?${query.toString()}`);
    },

    getProductById: async (id: string): Promise<AffiliateProduct> => {
        return api.get(`/store/products/${id}`);
    },

    getCategories: async (): Promise<{ categories: AffiliateCategory[] }> => {
        return api.get("/store/categories");
    },
};

export const adminStoreService = {
    getAllProducts: async (params?: { page?: number; limit?: number }): Promise<AffiliateProductsResponse> => {
        const query = new URLSearchParams();
        if (params?.page) query.set("page", String(params.page));
        if (params?.limit) query.set("limit", String(params.limit));
        return api.get(`/admin/store/products?${query.toString()}`);
    },

    createProduct: async (data: {
        name: string;
        description: string;
        imageUrl?: string;
        affiliateUrl: string;
        displayPrice?: number;
        categoryId?: string;
    }): Promise<{ id: string; slug: string }> => {
        return api.post("/admin/store/products", data);
    },

    updateProduct: async (id: string, data: Partial<AffiliateProduct>): Promise<{ success: boolean }> => {
        return api.put(`/admin/store/products/${id}`, data);
    },

    deleteProduct: async (id: string): Promise<{ success: boolean }> => {
        return api.delete(`/admin/store/products/${id}`, { data: {} });
    },

    createCategory: async (name: string): Promise<{ id: string; slug: string }> => {
        return api.post("/admin/store/categories", { name });
    },
};
