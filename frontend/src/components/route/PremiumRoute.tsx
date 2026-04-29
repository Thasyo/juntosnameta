import { Navigate, Outlet, Link } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";
import { useEffectiveTier } from "../../hooks/useEffectiveTier";
import { useSubscription } from "../../hooks/subscription/useSubscription";
import { Header } from "../header/Header";
import { LoaderCircle, Lock } from "lucide-react";
import { Button } from "../ui/button";

export const PremiumRoute = () => {
    const { data, isLoading: authLoading, isAuthenticated } = useAuth();
    const { isLoading: subLoading } = useSubscription();
    const tier = useEffectiveTier();

    if (authLoading || subLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (!isAuthenticated || !data) {
        return <Navigate to="/auth" replace />;
    }

    if (tier !== "PREMIUM") {
        return (
            <>
                <Header />
                <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
                    <div className="p-5 bg-emerald-50 rounded-full mb-6">
                        <Lock className="h-12 w-12 text-emerald-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">
                        Conteúdo exclusivo Premium
                    </h1>
                    <p className="text-slate-500 max-w-sm mb-8">
                        O Blog é exclusivo para assinantes do plano <strong className="text-emerald-700">Premium</strong>.
                        Assine agora e tenha acesso a todos os artigos de educação financeira.
                    </p>
                    <Link to="/pricing">
                        <Button className="bg-emerald-600 hover:bg-emerald-700 px-8">
                            Ver planos
                        </Button>
                    </Link>
                </div>
            </>
        );
    }

    return (
        <>
            <Header />
            <Outlet />
        </>
    );
};
