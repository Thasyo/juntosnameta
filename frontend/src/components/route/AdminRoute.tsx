import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";

export const AdminRoute = () => {
    const { data, isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center" />;
    }

    if (!isAuthenticated || !data) {
        return <Navigate to="/auth" replace />;
    }

    if (data?.user?.role !== "ADMIN") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};
