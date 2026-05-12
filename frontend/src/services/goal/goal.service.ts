import { api } from "../api";

export const goalService = {
    
    getGoalById: async (id: string) => await api.get(`/goals/${id}`),
    getGoalsByUserId: async () => await api.get(`/goals/list`),
    createGoal: async (data: object) => await api.post('/goals', data),
    updateGoal: async (id: string, data: any) => await api.put(`/goals/${id}`, data),
    deleteGoal: async (id: string, data: any) => await api.delete(`/goals/${id}`, { data }),
    addAmount: async (id: string, data: any) => await api.put(`/goals/add/${id}`, data),
    withdrawAmount: async (id: string, data: any) => await api.put(`/goals/withdraw/${id}`, data),
    getGoalAnalytics: async () => await api.get(`/goals/analytics`)

}