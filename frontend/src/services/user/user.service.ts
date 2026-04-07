import { api } from "../api";

export const userService = {

    login: async(data: object) => await api.post('/auth/login', data),
    register: async(data: object) => await api.post('/users', data),
    forgotPassword: async(data: object) => await api.post('/auth/forgot-password', data),
    resetPassword: async(data: object) => await api.post('/auth/reset-password', data),
    getUserById: async(id: string) => await api.get(`/users/${id}`),
    updateUser: async(id: string, data: object) => await api.put(`/users/${id}`, data)

}