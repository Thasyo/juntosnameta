import { useQuery } from "@tanstack/react-query";
import { adminService } from "../../../services/admin/admin.service";
import { LoaderCircle, CreditCard } from "lucide-react";

const statusLabel: Record<string, string> = {
    ACTIVE: "Ativo",
    CANCELLED: "Cancelado",
    PAST_DUE: "Em atraso",
    INACTIVE: "Inativo",
};

export const AdminSubscriptionsPage = () => {
    const { data, isLoading } = useQuery({
        queryKey: ["admin-subscriptions"],
        queryFn: () => adminService.getSubscriptions(),
    });

    const subscriptions = data?.subscriptions ?? [];

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Assinaturas</h1>

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
                </div>
            ) : subscriptions.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                    <CreditCard className="h-12 w-12 mx-auto mb-4 text-slate-200" />
                    <p>Nenhuma assinatura encontrada.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">User ID</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Plano</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Status</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Renova em</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Desde</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {subscriptions.map(sub => (
                                <tr key={sub.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 text-slate-500 font-mono text-xs">{sub.userId.slice(0, 8)}...</td>
                                    <td className="px-5 py-3">
                                        <span className="font-semibold text-emerald-700">{sub.planType}</span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                            sub.status === "ACTIVE"
                                                ? "bg-emerald-100 text-emerald-700"
                                                : sub.status === "CANCELLED"
                                                ? "bg-red-100 text-red-600"
                                                : "bg-yellow-100 text-yellow-700"
                                        }`}>
                                            {statusLabel[sub.status] ?? sub.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-slate-500">
                                        {sub.currentPeriodEnd
                                            ? new Date(sub.currentPeriodEnd).toLocaleDateString("pt-BR")
                                            : "-"}
                                    </td>
                                    <td className="px-5 py-3 text-slate-500">
                                        {new Date(sub.createdAt).toLocaleDateString("pt-BR")}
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
