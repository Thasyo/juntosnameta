import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Field, FieldGroup, FieldLabel, FieldError } from "../ui/field";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "../../services/validations/userSchema";
import { useForgotPassword } from "../../hooks/user/useForgotPassword";

export function ForgotPasswordForm() {
    const [isSent, setIsSent] = useState(false);
    const { execute: forgotPassword, loading } = useForgotPassword();

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: { email: "" },
    });

    const onSubmit = async (data: ForgotPasswordFormValues) => {
        try {
            const result = await forgotPassword(data);
            if (result.success) {
                setIsSent(true);
                toast.success(`${result.message}`);
            }
        } catch (error) {
            toast.error("Erro na conexão com o servidor.");
        }
    };

    if (isSent) {
        return (
            <div className="flex flex-col items-center text-center space-y-6">
                <div className="bg-emerald-50 p-4 rounded-full">
                    <Mail className="h-10 w-10 text-emerald-600" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-800">Verifique seu e-mail</h2>
                    <p className="text-sm text-slate-500">
                        Enviamos as instruções para <br />
                        <strong className="text-slate-700">{form.getValues("email")}</strong>
                    </p>
                </div>
                <Button variant="ghost" asChild className="text-emerald-600 hover:text-emerald-700">
                    <Link to="/auth/login" className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" /> Voltar para o Login
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FieldGroup>
                <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel className="text-slate-700">E-mail</FieldLabel>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input 
                                    {...field} 
                                    type="email" 
                                    placeholder="nome@exemplo.com" 
                                    className="pl-10 focus-visible:ring-emerald-500 h-11" 
                                    disabled={loading} 
                                />
                            </div>
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
            </FieldGroup>

            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-11 font-bold" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Enviar e-mail de recuperação"}
            </Button>

            <div className="text-center">
                <Link to="/auth/login" className="text-sm text-emerald-600 hover:underline font-medium">
                    Lembrei minha senha
                </Link>
            </div>
        </form>
    );
}