import { useState } from "react";
import { ShoppingBag, ExternalLink, ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { useAffiliateProducts } from "../../hooks/store/useAffiliateProducts";
import { useAffiliateCategories } from "../../hooks/store/useAffiliateCategories";
import { Button } from "../../components/ui/button";

const formatPrice = (price?: number) => {
    if (!price) return null;
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

export const StorePage = () => {
    const [page, setPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

    const { products, total, limit, isLoading } = useAffiliateProducts({ page, limit: 12, categoryId: selectedCategory });
    const { categories } = useAffiliateCategories();

    const totalPages = Math.ceil(total / limit);

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="bg-emerald-700 text-white py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="flex justify-center mb-4">
                        <ShoppingBag className="h-10 w-10 text-emerald-200" />
                    </div>
                    <h1 className="text-4xl font-bold mb-3">Loja de Produtos</h1>
                    <p className="text-emerald-100 text-lg">
                        Ferramentas e recursos curados para acelerar sua jornada financeira.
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
                ) : products.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">
                        <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                        <p className="text-lg font-medium">Nenhum produto disponível.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {products.map(product => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-slate-100 flex flex-col"
                            >
                                {product.imageUrl ? (
                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className="w-full h-44 object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-44 bg-emerald-50 flex items-center justify-center">
                                        <ShoppingBag className="h-10 w-10 text-emerald-300" />
                                    </div>
                                )}
                                <div className="p-4 flex flex-col flex-1">
                                    {product.categoryName && (
                                        <span className="text-xs text-emerald-600 font-medium mb-1">{product.categoryName}</span>
                                    )}
                                    <h3 className="font-bold text-slate-900 text-sm leading-snug mb-2 line-clamp-2">{product.name}</h3>
                                    <p className="text-slate-500 text-xs line-clamp-3 flex-1 mb-4">{product.description}</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        {formatPrice(product.displayPrice) && (
                                            <span className="font-bold text-emerald-700">{formatPrice(product.displayPrice)}</span>
                                        )}
                                        <a
                                            href={product.affiliateUrl}
                                            target="_blank"
                                            rel="noopener noreferrer sponsored"
                                            className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors ml-auto"
                                        >
                                            Ver produto <ExternalLink className="h-3 w-3" />
                                        </a>
                                    </div>
                                </div>
                            </div>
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
                        <span className="text-sm text-slate-600">Página {page} de {totalPages}</span>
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
