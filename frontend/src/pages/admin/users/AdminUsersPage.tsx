import { useQuery } from "@tanstack/react-query";
import { adminService } from "../../../services/admin/admin.service";
import { LoaderCircle, Users } from "lucide-react";

export const AdminUsersPage = () => {
    const { data, isLoading } = useQuery({
        queryKey: ["admin-users"],
        queryFn: () => adminService.getUsers(),
    });

    const users = data?.users ?? [];

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Usuários</h1>

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
                </div>
            ) : users.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                    <Users className="h-12 w-12 mx-auto mb-4 text-slate-200" />
                    <p>Nenhum usuário encontrado.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Nome</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Email</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Role</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Desde</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 font-medium text-slate-900">{user.name}</td>
                                    <td className="px-5 py-3 text-slate-500">{user.email}</td>
                                    <td className="px-5 py-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                            user.role === "ADMIN"
                                                ? "bg-purple-100 text-purple-700"
                                                : "bg-slate-100 text-slate-500"
                                        }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-slate-500">
                                        {new Date(user.createdAt).toLocaleDateString("pt-BR")}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
