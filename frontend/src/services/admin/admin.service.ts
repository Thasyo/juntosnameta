import { api } from "../api";

export const adminService = {
    getUsers: async (): Promise<{
        users: Array<{ id: string; name: string; email: string; role: string; createdAt: string }>
    }> => {
        return api.get("/admin/users");
    },

    getSubscriptions: async (): Promise<{
        subscriptions: Array<{
            id: string;
            userId: string;
            planType: string;
            status: string;
            currentPeriodEnd?: string;
            createdAt: string;
        }>
    }> => {
        return api.get("/admin/subscriptions");
    },
};
