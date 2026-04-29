import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Tag, ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { useBlogPosts } from "../../hooks/blog/useBlogPosts";
import { useBlogCategories } from "../../hooks/blog/useBlogCategories";
import { Button } from "../../components/ui/button";

export const BlogPage = () => {
    const [page, setPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

    const { posts, total, limit, isLoading } = useBlogPosts({ page, limit: 9, categoryId: selectedCategory });
    const { categories } = useBlogCategories();

    const totalPages = Math.ceil(total / limit);

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "";
        return new Date(dateStr).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="bg-emerald-700 text-white py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="flex justify-center mb-4">
                        <BookOpen className="h-10 w-10 text-emerald-200" />
                    </div>
                    <h1 className="text-4xl font-bold mb-3">Blog Financeiro</h1>
                    <p className="text-emerald-100 text-lg">
                        Conteúdo sobre educação financeira, renda extra e independência financeira.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-10">
                <div className="flex flex-wrap gap-2 mb-8">
                    <Button
                        variant={!selectedCategory ? "default" : "outline"}
                        size="sm"
                        onClick={() => { setSelectedCategory(undefined); setPage(1); }}
                        className="rounded-full"
                    >
                        Todos
                    </Button>
                    {categories.map(cat => (
                        <Button
                            key={cat.id}
                            variant={selectedCategory === cat.id ? "default" : "outline"}
                            size="sm"
                            onClick={() => { setSelectedCategory(cat.id); setPage(1); }}
                            className="rounded-full"
                        >
                            {cat.name}
                        </Button>
                    ))}
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <LoaderCircle className="h-10 w-10 animate-spin text-emerald-600" />
                    </div>
                ) : posts.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">
                        <BookOpen className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                        <p className="text-lg font-medium">Nenhum post encontrado.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map(post => (
                            <Link
                                key={post.id}
                                to={`/blog/${post.slug}`}
                                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group border border-slate-100"
                            >
                                {post.coverImageUrl ? (
                                    <img
                                        src={post.coverImageUrl}
                                        alt={post.title}
                                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-44 bg-emerald-50 flex items-center justify-center">
                                        <BookOpen className="h-12 w-12 text-emerald-300" />
                                    </div>
                                )}
                                <div className="p-5">
                                    {post.categoryName && (
                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full mb-3">
                                            <Tag className="h-3 w-3" /> {post.categoryName}
                                        </span>
                                    )}
                                    <h2 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">
                                        {post.title}
                                    </h2>
                                    {post.excerpt && (
                                        <p className="text-slate-500 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                                    )}
                                    <div className="flex items-center gap-3 text-xs text-slate-400">
                                        {post.readingTime && (
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-3 w-3" /> {post.readingTime} min de leitura
                                            </span>
                                        )}
                                        <span>{formatDate(post.publishedAt)}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-3 mt-10">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page <= 1}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm text-slate-600">
                            Página {page} de {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page >= totalPages}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
