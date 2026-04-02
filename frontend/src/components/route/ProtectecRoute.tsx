import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";
import { Header } from "../header/Header";

export const ProtectedRoute = () => 
{
    const { data, isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center bg-transparent"></div>;
    }

    if (!isAuthenticated || !data) {
        return <Navigate to="/auth" replace />;
    }

    return (
        <>
            <Header />
            <Outlet />
        </>
    );
};