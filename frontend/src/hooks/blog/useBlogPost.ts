import { useQuery } from "@tanstack/react-query";
import { blogService } from "../../services/blog/blog.service";

export const useBlogPost = (slug: string) => {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["blog-post", slug],
        queryFn: () => blogService.getPostBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5,
    });

    return { post: data, isLoading, isError };
};
