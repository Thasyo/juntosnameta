import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { adminBlogService } from "../../../services/blog/blog.service";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { toast } from "sonner";
import type { BlogCategory, BlogPost } from "../../../types/blog";
import { X } from "lucide-react";

type FormData = {
    title: string;
    content: string;
    excerpt: string;
    coverImageUrl: string;
    categoryId: string;
    readingTime: number;
};

interface Props {
    post: BlogPost | null;
    categories: BlogCategory[];
    onClose: () => void;
    onSuccess: () => void;
}

export const AdminBlogPostForm = ({ post, categories, onClose, onSuccess }: Props) => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            title: post?.title ?? "",
            content: post?.content ?? "",
            excerpt: post?.excerpt ?? "",
            coverImageUrl: post?.coverImageUrl ?? "",
            categoryId: post?.categoryId ?? "",
            readingTime: post?.readingTime ?? 5,
        }
    });

    const createMutation = useMutation({
        mutationFn: (data: FormData) => adminBlogService.createPost({
            ...data,
            readingTime: Number(data.readingTime),
            categoryId: data.categoryId || undefined,
        }),
        onSuccess: () => { toast.success("Post criado!"); onSuccess(); },
        onError: (e: Error) => toast.error(e.message),
    });

    const updateMutation = useMutation({
        mutationFn: (data: FormData) => adminBlogService.updatePost(post!.id, {
            ...data,
            readingTime: Number(data.readingTime),
            categoryId: data.categoryId || undefined,
        }),
        onSuccess: () => { toast.success("Post atualizado!"); onSuccess(); },
        onError: (e: Error) => toast.error(e.message),
    });

    const onSubmit = (data: FormData) => {
        if (post) {
            updateMutation.mutate(data);
        } else {
            createMutation.mutate(data);
        }
    };

    const isLoading = createMutation.isPending || updateMutation.isPending;

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center overflow-y-auto py-10">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">
                        {post ? "Editar Post" : "Novo Post"}
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Título *</label>
                        <Input {...register("title", { required: "Título obrigatório" })} placeholder="Título do post" />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Resumo</label>
                        <Input {...register("excerpt")} placeholder="Breve descrição do post" />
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
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tempo de leitura (min)</label>
                            <Input type="number" {...register("readingTime")} min={1} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URL da capa</label>
                        <Input {...register("coverImageUrl")} placeholder="https://..." />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Conteúdo * (HTML)</label>
                        <textarea
                            {...register("content", { required: "Conteúdo obrigatório" })}
                            rows={12}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-y"
                            placeholder="<p>Conteúdo do post em HTML...</p>"
                        />
                        {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
                        <Button type="submit" disabled={isLoading} className="bg-emerald-600 hover:bg-emerald-700">
                            {isLoading ? "Salvando..." : post ? "Salvar alterações" : "Criar post"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
