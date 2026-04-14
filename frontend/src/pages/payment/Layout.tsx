import logo from "../../assets/logo1.png";

interface PaymentLayoutProps {
  children: React.ReactNode;
}

export function PaymentLayout({ children }: PaymentLayoutProps)
{
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50/50 p-4 font-sans">
            <div className="flex flex-col items-center mb-8">
                <img src={logo} alt="Juntos na Meta" className="h-30" />
                <p className="text-sm italic text-slate-600">
                    Organize suas finanças e alcance seus objetivos.
                </p>
            </div>

            <div className="flex flex-col gap-5 justify-center items-center w-full max-w-112.5 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
                {children}
            </div>

            <div className="mt-8 text-[10px] text-center text-slate-400 uppercase tracking-widest max-w-75 leading-relaxed">
                Ao continuar, você concorda com nossos termos de serviço e política de privacidade.
            </div>
        </div>
    );
}