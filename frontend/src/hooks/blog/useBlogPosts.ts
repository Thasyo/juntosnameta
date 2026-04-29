import { useQuery } from "@tanstack/react-query";
import { blogService } from "../../services/blog/blog.service";

export const useBlogPosts = (params?: { page?: number; limit?: number; categoryId?: string }) => {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ["blog-posts", params],
        queryFn: () => blogService.getPosts(params),
        staleTime: 1000 * 60 * 5,
    });

    return {
        posts: data?.posts ?? [],
        total: data?.total ?? 0,
        page: data?.page ?? 1,
        limit: data?.limit ?? 10,
        isLoading,
        isError,
        refetch,
    };
};
