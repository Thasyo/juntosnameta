import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../services/api";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: data, isLoading, isError } = useQuery({
      queryKey: ["auth-user"],
      queryFn: async () => 
      {
        const response = await api.get("/auth/me");
        return response;
      },
      retry: false,
      staleTime: 0,
      gcTime: 0
  });

  const signOut = async () => 
  {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Erro ao deslogar no servidor:", error);
    } finally {
      queryClient.clear();
      navigate('/auth', { replace: true });
      window.location.href = '/auth';
    }
  };

  return { data, isLoading, isAuthenticated: !!data && !isLoading && !isError, signOut };
};