import { Users, CreditCard, BookOpen, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const cards = [
    { label: "Usuários", icon: Users, href: "/admin/users", color: "bg-blue-500" },
    { label: "Assinaturas", icon: CreditCard, href: "/admin/subscriptions", color: "bg-emerald-500" },
    { label: "Posts do Blog", icon: BookOpen, href: "/admin/blog", color: "bg-purple-500" },
    { label: "Produtos da Loja", icon: ShoppingBag, href: "/admin/store", color: "bg-orange-500" },
];

export const AdminDashboard = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-8">Painel Administrativo</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cards.map(card => (
                    <Link
                        key={card.href}
                        to={card.href}
                        className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 p-6 flex items-center gap-4"
                    >
                        <div className={`p-3 rounded-xl ${card.color}`}>
                            <card.icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-semibold text-slate-800">{card.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};
