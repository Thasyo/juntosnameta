import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, BookOpen, ShoppingBag, Users, CreditCard, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/auth/useAuth";

const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard, end: true },
    { label: "Blog", href: "/admin/blog", icon: BookOpen },
    { label: "Loja", href: "/admin/store", icon: ShoppingBag },
    { label: "Usuários", href: "/admin/users", icon: Users },
    { label: "Assinaturas", href: "/admin/subscriptions", icon: CreditCard },
];

export const AdminLayout = () => {
    const { signOut, data } = useAuth();

    return (
        <div className="flex min-h-screen bg-slate-100">
            <aside className="w-60 bg-slate-900 text-white flex flex-col fixed inset-y-0 left-0 z-50">
                <div className="px-6 py-5 border-b border-slate-700">
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">Admin</p>
                    <p className="font-bold text-white truncate">{data?.user?.name}</p>
                    <p className="text-xs text-slate-400 truncate">{data?.user?.email}</p>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1">
                    {navItems.map(item => (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            end={item.end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-emerald-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="px-3 py-4 border-t border-slate-700">
                    <button
                        onClick={signOut}
                        className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-400 hover:bg-slate-800 transition-colors"
                    >
                        <LogOut className="h-4 w-4" /> Sair
                    </button>
                </div>
            </aside>

            <main className="ml-60 flex-1 p-8 min-h-screen">
                <Outlet />
            </main>
        </div>
    );
};
