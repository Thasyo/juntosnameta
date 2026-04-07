import { ResetPasswordForm } from "../../components/auth/ResetPassword";
import { AuthLayout } from "./Layout";

export function ResetPasswordPage()
{
    return (
        <AuthLayout activeTab="security">
            <ResetPasswordForm />
        </AuthLayout>
    );
}