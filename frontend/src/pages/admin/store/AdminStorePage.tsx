import { useState } from "react";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, LoaderCircle, ShoppingBag, Tag } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminStoreService, storeService } from "../../../services/store/store.service";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { toast } from "sonner";
import { AdminProductForm } from "./AdminProductForm";
import type { AffiliateProduct } from "../../../types/store";

export const AdminStorePage = () => {
    const queryClient = useQueryClient();
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<AffiliateProduct | null>(null);
    const [showCategoryForm, setShowCategoryForm] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");

    const { data, isLoading } = useQuery({
        queryKey: ["admin-store-products"],
        queryFn: () => adminStoreService.getAllProducts({ limit: 50 }),
    });

    const { data: categoriesData } = useQuery({
        queryKey: ["affiliate-categories"],
        queryFn: () => storeService.getCategories(),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => adminStoreService.deleteProduct(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-store-products"] });
            toast.success("Produto excluído.");
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const toggleMutation = useMutation({
        mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
            adminStoreService.updateProduct(id, { isActive }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-store-products"] });
            toast.success("Status atualizado.");
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const createCategoryMutation = useMutation({
        mutationFn: (name: string) => adminStoreService.createCategory(name),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["affiliate-categories"] });
            toast.success("Categoria criada!");
            setNewCategoryName("");
            setShowCategoryForm(false);
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const products = data?.products ?? [];
    const categories = categoriesData?.categories ?? [];

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Produtos da Loja</h1>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setShowCategoryForm(v => !v)}
                    >
                        <Tag className="h-4 w-4 mr-2" /> Categorias
                    </Button>
                    <Button
                        onClick={() => { setEditingProduct(null); setShowForm(true); }}
                        className="bg-emerald-600 hover:bg-emerald-700"
                    >
                        <Plus className="h-4 w-4 mr-2" /> Novo Produto
                    </Button>
                </div>
            </div>

            {showCategoryForm && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
                    <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <Tag className="h-4 w-4 text-emerald-600" /> Gerenciar Categorias
                    </h2>
                    <div className="flex gap-2 mb-4">
                        <Input
                            placeholder="Nome da nova categoria..."
                            value={newCategoryName}
                            onChange={e => setNewCategoryName(e.target.value)}
                            onKeyDown={e => {
                                if (e.key === "Enter" && newCategoryName.trim()) {
                                    createCategoryMutation.mutate(newCategoryName.trim());
                                }
                            }}
                            className="max-w-xs"
                        />
                        <Button
                            onClick={() => {
                                if (newCategoryName.trim()) {
                                    createCategoryMutation.mutate(newCategoryName.trim());
                                }
                            }}
                            disabled={!newCategoryName.trim() || createCategoryMutation.isPending}
                            className="bg-emerald-600 hover:bg-emerald-700"
                        >
                            {createCategoryMutation.isPending ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                            ) : (
                                <Plus className="h-4 w-4" />
                            )}
                            Adicionar
                        </Button>
                    </div>
                    {categories.length === 0 ? (
                        <p className="text-sm text-slate-400">Nenhuma categoria cadastrada ainda.</p>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <span
                                    key={cat.id}
                                    className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-sm font-medium px-3 py-1 rounded-full border border-emerald-200"
                                >
                                    {cat.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {showForm && (
                <AdminProductForm
                    product={editingProduct}
                    categories={categories}
                    onClose={() => setShowForm(false)}
                    onSuccess={() => {
                        setShowForm(false);
                        queryClient.invalidateQueries({ queryKey: ["admin-store-products"] });
                    }}
                />
            )}

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                    <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-slate-200" />
                    <p>Nenhum produto cadastrado ainda.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Nome</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Categoria</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Preço</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Status</th>
                                <th className="text-right px-5 py-3 font-semibold text-slate-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.map((product: AffiliateProduct) => (
                                <tr key={product.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 font-medium text-slate-900 max-w-xs truncate">{product.name}</td>
                                    <td className="px-5 py-3 text-slate-500">{product.categoryName ?? "-"}</td>
                                    <td className="px-5 py-3 text-slate-700">
                                        {product.displayPrice
                                            ? `R$ ${product.displayPrice.toFixed(2).replace(".", ",")}`
                                            : "-"}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                            product.isActive
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-slate-100 text-slate-500"
                                        }`}>
                                            {product.isActive ? "Ativo" : "Inativo"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => toggleMutation.mutate({ id: product.id, isActive: !product.isActive })}
                                                className="text-slate-400 hover:text-emerald-600 transition-colors"
                                                title={product.isActive ? "Desativar" : "Ativar"}
                                            >
                                                {product.isActive
                                                    ? <ToggleRight className="h-5 w-5 text-emerald-500" />
                                                    : <ToggleLeft className="h-5 w-5" />}
                                            </button>
                                            <button
                                                onClick={() => { setEditingProduct(product); setShowForm(true); }}
                                                className="text-slate-400 hover:text-blue-600 transition-colors"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (confirm("Excluir este produto?")) deleteMutation.mutate(product.id);
                                                }}
                                                className="text-slate-400 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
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
