import logo from "../../assets/logo1.png";

interface AuthLayoutProps {
  children: React.ReactNode;
  activeTab: "recovery" | "security";
}

export function AuthLayout({ children, activeTab }: AuthLayoutProps)
{
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50/50 p-4 font-sans">
        <div className="flex flex-col items-center mb-8">
            <img src={logo} alt="Juntos na Meta" className="h-16 mb-2" />
            <p className="text-sm italic text-slate-600">
            Organize suas finanças e alcance seus objetivos.
            </p>
        </div>

        <div className="w-full max-w-112.5 flex -mb-px">
            <div className={`flex-1 text-center py-2 border border-b-0 rounded-t-lg font-medium text-sm ${activeTab === 'recovery' ? 'bg-white border-slate-200' : 'bg-slate-100/50 border-transparent text-slate-400'}`}>
                Recuperação
            </div>
            <div className={`flex-1 text-center py-2 border border-b-0 rounded-t-lg font-medium text-sm ${activeTab === 'security' ? 'bg-white border-slate-200' : 'bg-slate-100/50 border-transparent text-slate-400'}`}>
                Segurança
            </div>
        </div>

        <div className="w-full max-w-112.5 bg-white rounded-b-2xl rounded-tr-none shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
            {children}
        </div>

        <div className="mt-8 text-[10px] text-center text-slate-400 uppercase tracking-widest max-w-75 leading-relaxed">
            Ao continuar, você concorda com nossos termos de serviço e política de privacidade.
        </div>
        </div>
    );
}