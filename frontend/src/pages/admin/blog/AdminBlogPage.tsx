import { useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, LoaderCircle, BookOpen, Tag } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminBlogService, blogService } from "../../../services/blog/blog.service";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { toast } from "sonner";
import { AdminBlogPostForm } from "./AdminBlogPostForm";
import type { BlogPost } from "../../../types/blog";

export const AdminBlogPage = () => {
    const queryClient = useQueryClient();
    const [showForm, setShowForm] = useState(false);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
    const [showCategoryForm, setShowCategoryForm] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");

    const { data, isLoading } = useQuery({
        queryKey: ["admin-blog-posts"],
        queryFn: () => adminBlogService.getAllPosts({ limit: 50 }),
    });

    const { data: categoriesData } = useQuery({
        queryKey: ["blog-categories"],
        queryFn: () => blogService.getCategories(),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => adminBlogService.deletePost(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
            toast.success("Post excluído.");
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const publishMutation = useMutation({
        mutationFn: ({ id, publish }: { id: string; publish: boolean }) =>
            adminBlogService.publishPost(id, publish),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
            toast.success("Status do post atualizado.");
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const createCategoryMutation = useMutation({
        mutationFn: (name: string) => adminBlogService.createCategory(name),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blog-categories"] });
            toast.success("Categoria criada!");
            setNewCategoryName("");
            setShowCategoryForm(false);
        },
        onError: (e: Error) => toast.error(e.message),
    });

    const posts = data?.posts ?? [];
    const categories = categoriesData?.categories ?? [];

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Posts do Blog</h1>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setShowCategoryForm(v => !v)}
                    >
                        <Tag className="h-4 w-4 mr-2" /> Categorias
                    </Button>
                    <Button
                        onClick={() => { setEditingPost(null); setShowForm(true); }}
                        className="bg-emerald-600 hover:bg-emerald-700"
                    >
                        <Plus className="h-4 w-4 mr-2" /> Novo Post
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
                <AdminBlogPostForm
                    post={editingPost}
                    categories={categories}
                    onClose={() => setShowForm(false)}
                    onSuccess={() => {
                        setShowForm(false);
                        queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
                    }}
                />
            )}

            {isLoading ? (
                <div className="flex justify-center py-20">
                    <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                    <BookOpen className="h-12 w-12 mx-auto mb-4 text-slate-200" />
                    <p>Nenhum post criado ainda.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Título</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Categoria</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Status</th>
                                <th className="text-left px-5 py-3 font-semibold text-slate-600">Publicado</th>
                                <th className="text-right px-5 py-3 font-semibold text-slate-600">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {posts.map((post: any) => (
                                <tr key={post.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 font-medium text-slate-900 max-w-xs truncate">{post.title}</td>
                                    <td className="px-5 py-3 text-slate-500">{post.categoryName ?? "-"}</td>
                                    <td className="px-5 py-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                            post.status === "PUBLISHED"
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-slate-100 text-slate-500"
                                        }`}>
                                            {post.status === "PUBLISHED" ? "Publicado" : "Rascunho"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-slate-500">
                                        {post.publishedAt
                                            ? new Date(post.publishedAt).toLocaleDateString("pt-BR")
                                            : "-"}
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => publishMutation.mutate({ id: post.id, publish: post.status !== "PUBLISHED" })}
                                                className="text-slate-400 hover:text-emerald-600 transition-colors"
                                                title={post.status === "PUBLISHED" ? "Despublicar" : "Publicar"}
                                            >
                                                {post.status === "PUBLISHED" ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                            <button
                                                onClick={() => { setEditingPost(post); setShowForm(true); }}
                                                className="text-slate-400 hover:text-blue-600 transition-colors"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (confirm("Excluir este post?")) deleteMutation.mutate(post.id);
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
