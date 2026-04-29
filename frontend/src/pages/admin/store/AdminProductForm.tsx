import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { adminStoreService } from "../../../services/store/store.service";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { toast } from "sonner";
import type { AffiliateCategory, AffiliateProduct } from "../../../types/store";
import { X } from "lucide-react";

type FormData = {
    name: string;
    description: string;
    imageUrl: string;
    affiliateUrl: string;
    displayPrice: number;
    categoryId: string;
};

interface Props {
    product: AffiliateProduct | null;
    categories: AffiliateCategory[];
    onClose: () => void;
    onSuccess: () => void;
}

export const AdminProductForm = ({ product, categories, onClose, onSuccess }: Props) => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            name: product?.name ?? "",
            description: product?.description ?? "",
            imageUrl: product?.imageUrl ?? "",
            affiliateUrl: product?.affiliateUrl ?? "",
            displayPrice: product?.displayPrice ?? 0,
            categoryId: product?.categoryId ?? "",
        }
    });

    const createMutation = useMutation({
        mutationFn: (data: FormData) => adminStoreService.createProduct({
            ...data,
            displayPrice: Number(data.displayPrice) || undefined,
            categoryId: data.categoryId || undefined,
        }),
        onSuccess: () => { toast.success("Produto criado!"); onSuccess(); },
        onError: (e: Error) => toast.error(e.message),
    });

    const updateMutation = useMutation({
        mutationFn: (data: FormData) => adminStoreService.updateProduct(product!.id, {
            ...data,
            displayPrice: Number(data.displayPrice) || undefined,
            categoryId: data.categoryId || undefined,
        }),
        onSuccess: () => { toast.success("Produto atualizado!"); onSuccess(); },
        onError: (e: Error) => toast.error(e.message),
    });

    const onSubmit = (data: FormData) => {
        if (product) {
            updateMutation.mutate(data);
        } else {
            createMutation.mutate(data);
        }
    };

    const isLoading = createMutation.isPending || updateMutation.isPending;

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">
                        {product ? "Editar Produto" : "Novo Produto"}
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nome *</label>
                        <Input {...register("name", { required: "Nome obrigatório" })} placeholder="Nome do produto" />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Descrição *</label>
                        <textarea
                            {...register("description", { required: "Descrição obrigatória" })}
                            rows={3}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                            placeholder="Descreva o produto..."
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URL de afiliado *</label>
                        <Input {...register("affiliateUrl", { required: "URL obrigatória" })} placeholder="https://..." />
                        {errors.affiliateUrl && <p className="text-red-500 text-xs mt-1">{errors.affiliateUrl.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
                            <select
                                {...register("categoryId")}
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            >
                                <option value="">Sem categoria</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Preço (exibição)</label>
                            <Input type="number" step="0.01" min={0} {...register("displayPrice")} placeholder="0,00" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URL da imagem</label>
                        <Input {...register("imageUrl")} placeholder="https://..." />
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
                        <Button type="submit" disabled={isLoading} className="bg-emerald-600 hover:bg-emerald-700">
                            {isLoading ? "Salvando..." : product ? "Salvar alterações" : "Criar produto"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
