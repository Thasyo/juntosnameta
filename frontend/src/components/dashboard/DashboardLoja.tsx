import { ExternalLink, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useAffiliateProducts } from "../../hooks/store/useAffiliateProducts";
import { DashboardCarousel } from "./DashboardCarousel";
import type { AffiliateProduct } from "../../types/store";

const formatPrice = (price?: number) => {
    if (!price) return null;
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

const ProductCard = ({ product }: { product: AffiliateProduct }) => (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full">
        <div className="w-full aspect-[4/3] bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100">
            {product.imageUrl ? (
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain p-3"
                />
            ) : (
                <ShoppingBag className="h-8 w-8 text-slate-300" />
            )}
        </div>
        <div className="p-4 flex flex-col flex-1">
            {product.categoryName && (
                <span className="text-xs text-emerald-600 font-medium mb-1">{product.categoryName}</span>
            )}
            <h3 className="font-semibold text-slate-900 text-sm leading-snug mb-1 line-clamp-2">{product.name}</h3>
            <p className="text-slate-500 text-xs line-clamp-2 flex-1 mb-3">{product.description}</p>
            <div className="flex items-center justify-between mt-auto">
                {formatPrice(product.displayPrice) && (
                    <span className="font-bold text-emerald-700 text-sm">{formatPrice(product.displayPrice)}</span>
                )}
                <a
                    href={product.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ml-auto"
                >
                    Ver <ExternalLink className="h-3 w-3" />
                </a>
            </div>
        </div>
    </div>
);

const SkeletonCard = () => (
    <div className="snap-start flex-none w-[72vw] sm:w-64 h-64 bg-slate-100 rounded-2xl animate-pulse" />
);

export const DashboardLoja = () => {
    const { products, isLoading } = useAffiliateProducts({ limit: 10 });

    if (!isLoading && products.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 pb-4">
            <div className="flex items-center justify-between px-4 sm:px-8">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">Loja</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Ferramentas para sua jornada financeira</p>
                </div>
                <Link
                    to="/store"
                    className="text-sm text-emerald-600 hover:text-emerald-700 hover:underline transition-colors shrink-0"
                >
                    Ver todos →
                </Link>
            </div>

            <DashboardCarousel scrollAmount={272}>
                {isLoading
                    ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
                    : products.map(product => (
                        <div key={product.id} className="snap-start flex-none w-[72vw] sm:w-64">
                            <ProductCard product={product} />
                        </div>
                    ))
                }
            </DashboardCarousel>
        </div>
    );
};
