import { useQuery } from "@tanstack/react-query";
import { storeService } from "../../services/store/store.service";

export const useAffiliateCategories = () => {
    const { data, isLoading } = useQuery({
        queryKey: ["affiliate-categories"],
        queryFn: () => storeService.getCategories(),
        staleTime: 1000 * 60 * 10,
    });

    return { categories: data?.categories ?? [], isLoading };
};
