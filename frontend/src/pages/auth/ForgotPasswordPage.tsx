import { ForgotPasswordForm } from "../../components/auth/ForgotPassword";
import { AuthLayout } from "./Layout";

export function ForgotPasswordPage()
{
    return (
        <AuthLayout activeTab="recovery">
            <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-slate-900">Esqueceu a senha?</h2>
                <p className="text-sm text-slate-500 mt-1">
                    Não se preocupe, vamos te ajudar a recuperar.
                </p>
            </div>

            <ForgotPasswordForm />
        </AuthLayout>
    );
}