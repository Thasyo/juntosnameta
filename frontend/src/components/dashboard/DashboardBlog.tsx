import { BookOpen, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useBlogPosts } from "../../hooks/blog/useBlogPosts";
import { DashboardCarousel } from "./DashboardCarousel";
import type { BlogPostSummary } from "../../types/blog";

const PostCard = ({ post }: { post: BlogPostSummary }) => {
    const dateStr = post.publishedAt
        ? format(parseISO(post.publishedAt), "dd 'de' MMM, yyyy", { locale: ptBR })
        : null;

    return (
        <Link
            to={`/blog/${post.slug}`}
            className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full"
        >
            {post.coverImageUrl ? (
                <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                />
            ) : (
                <div className="w-full h-36 bg-emerald-50 flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-emerald-300" />
                </div>
            )}
            <div className="p-4 flex flex-col flex-1">
                {post.categoryName && (
                    <span className="text-xs text-emerald-600 font-medium mb-1">{post.categoryName}</span>
                )}
                <h3 className="font-semibold text-slate-900 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {post.title}
                </h3>
                {post.excerpt && (
                    <p className="text-slate-500 text-xs line-clamp-2 flex-1 mb-2">{post.excerpt}</p>
                )}
                <div className="flex items-center gap-3 mt-auto text-xs text-slate-400">
                    {dateStr && <span>{dateStr}</span>}
                    {post.readingTime && (
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readingTime} min
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
};

const SkeletonCard = () => (
    <div className="snap-start flex-none w-[72vw] sm:w-64 h-64 bg-slate-100 rounded-2xl animate-pulse" />
);

export const DashboardBlog = () => {
    const { posts, isLoading } = useBlogPosts({ limit: 10 });

    if (!isLoading && posts.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 pb-10">
            <div className="flex items-center justify-between px-4 sm:px-8">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">Blog</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Artigos de educação financeira</p>
                </div>
                <Link
                    to="/blog"
                    className="text-sm text-emerald-600 hover:text-emerald-700 hover:underline transition-colors shrink-0"
                >
                    Ver todos →
                </Link>
            </div>

            <DashboardCarousel scrollAmount={272}>
                {isLoading
                    ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
                    : posts.map(post => (
                        <div key={post.id} className="snap-start flex-none w-[72vw] sm:w-64">
                            <PostCard post={post} />
                        </div>
                    ))
                }
            </DashboardCarousel>
        </div>
    );
};
