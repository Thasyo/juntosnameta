import { useQuery } from "@tanstack/react-query";
import { blogService } from "../../services/blog/blog.service";

export const useBlogCategories = () => {
    const { data, isLoading } = useQuery({
        queryKey: ["blog-categories"],
        queryFn: () => blogService.getCategories(),
        staleTime: 1000 * 60 * 10,
    });

    return { categories: data?.categories ?? [], isLoading };
};
