import { api } from "../api";

export const goalService = {
    
    getGoalById: async (id: string) => await api.get(`/goals/${id}`),
    getGoalsByUserId: async (userId: string) => await api.get(`/goals/user/${userId}`),
    createGoal: async (data: any) => await api.post('/goals', data),
    updateGoal: async (id: string, data: any) => await api.put(`/goals/${id}`, data),
    deleteGoal: async (id: string) => await api.delete(`/goals/${id}`),
    addAmount: async (id: string, amount: number) => await api.put(`/goals/add/${id}`, { amount }),
    withdrawAmount: async (id: string, amount: number) => await api.put(`/goals/withdraw/${id}`, { amount })

}