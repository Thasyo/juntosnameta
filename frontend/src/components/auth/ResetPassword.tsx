import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Field, FieldGroup, FieldLabel, FieldError } from "../ui/field";
import { resetPasswordSchema, type ResetPasswordFormValues } from "../../services/validations/userSchema";
import { useResetPassword } from "../../hooks/user/useResetPassword";

export function ResetPasswordForm() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token");
    const { execute: resetPassword, loading } = useResetPassword();

    const form = useForm<ResetPasswordFormValues>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: { newPassword: "", confirmPassword: "" },
    });

    const onSubmit = async (data: ResetPasswordFormValues) => {
        if (!token) {
            toast.error("Token de recuperação não encontrado.");
            return;
        }

        try {
            const result = await resetPassword({ 
                token, 
                newPassword: data.newPassword 
            });

            if (result.success) {
                toast.success("Senha alterada com sucesso!");
                navigate("/auth/login");
            }
        } catch (error) {
            toast.error("Falha ao redefinir senha. O link pode ter expirado.");
        }
    };

    if (!token) {
        return (
            <div className="text-center space-y-4">
                <p className="text-destructive font-medium">Link inválido ou expirado.</p>
                <Button variant="link" onClick={() => navigate("/auth/forgot-password")} className="text-emerald-600">
                    Solicitar novo link
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-xl font-bold text-slate-800">Nova senha</h1>
                <p className="text-sm text-slate-500">Crie uma combinação forte para sua segurança.</p>
            </div>

            <FieldGroup className="space-y-4">
                <Controller
                    name="newPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel className="text-slate-700">Nova Senha</FieldLabel>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input 
                                    {...field} 
                                    type="password" 
                                    placeholder="******" 
                                    className="pl-10 focus-visible:ring-emerald-500 h-11" 
                                    disabled={loading} 
                                />
                            </div>
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <Controller
                    name="confirmPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel className="text-slate-700">Confirmar Senha</FieldLabel>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input 
                                    {...field} 
                                    type="password" 
                                    placeholder="******" 
                                    className="pl-10 focus-visible:ring-emerald-500 h-11" 
                                    disabled={loading} 
                                />
                            </div>
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
            </FieldGroup>

            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-11 font-bold transition-all" disabled={loading}>
                {loading ? (
                    <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" /> Alterando...
                    </div>
                ) : (
                    "Redefinir Senha"
                )}
            </Button>
        </form>
    );
}