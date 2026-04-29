import { useQuery } from "@tanstack/react-query";
import { storeService } from "../../services/store/store.service";

export const useAffiliateProducts = (params?: { page?: number; limit?: number; categoryId?: string }) => {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ["affiliate-products", params],
        queryFn: () => storeService.getProducts(params),
        staleTime: 1000 * 60 * 5,
    });

    return {
        products: data?.products ?? [],
        total: data?.total ?? 0,
        page: data?.page ?? 1,
        limit: data?.limit ?? 12,
        isLoading,
        isError,
        refetch,
    };
};
