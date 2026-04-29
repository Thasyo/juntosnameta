import { useParams, Link } from "react-router-dom";
import { Clock, Tag, ArrowLeft, LoaderCircle } from "lucide-react";
import { useBlogPost } from "../../hooks/blog/useBlogPost";
import { Button } from "../../components/ui/button";

export const BlogPostPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const { post, isLoading, isError } = useBlogPost(slug ?? "");

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "";
        return new Date(dateStr).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <LoaderCircle className="h-10 w-10 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (isError || !post) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <p className="text-slate-500 text-lg">Post não encontrado.</p>
                <Link to="/blog">
                    <Button variant="outline">Voltar ao Blog</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {post.coverImageUrl && (
                <div className="w-full max-h-80 overflow-hidden">
                    <img src={post.coverImageUrl} alt={post.title} className="w-full h-80 object-cover" />
                </div>
            )}

            <div className="max-w-3xl mx-auto px-6 py-10">
                <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-700 mb-6 transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Voltar ao Blog
                </Link>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                    {post.categoryName && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                            <Tag className="h-3 w-3" /> {post.categoryName}
                        </span>
                    )}
                    {post.readingTime && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                            <Clock className="h-3 w-3" /> {post.readingTime} min de leitura
                        </span>
                    )}
                    <span className="text-xs text-slate-400">{formatDate(post.publishedAt)}</span>
                </div>

                <h1 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">{post.title}</h1>

                {post.excerpt && (
                    <p className="text-lg text-slate-600 mb-8 font-medium border-l-4 border-emerald-500 pl-4 italic">
                        {post.excerpt}
                    </p>
                )}

                <div
                    className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-emerald-600 prose-strong:text-slate-800"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </div>
        </div>
    );
};
