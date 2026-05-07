import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUserSchema, registerUserSchema, type LoginFormValues, type RegisterFormValues } from "../../services/validations/userSchema";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import logo from "../../assets/icon.png";
import { useLogin } from "../../hooks/user/useLogin";
import { useCreateUser } from "../../hooks/user/useCreateUser";
import { toast } from "sonner";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/auth/useAuth";
import { useEffect, useState } from "react";

export const AuthPage = () => 
{
    const { isAuthenticated, isLoading } = useAuth();
    const [searchParams] = useSearchParams();
    const defaultTab = searchParams.get("tab") === "register" ? "register" : "login";
    const [activeTab, setActiveTab] = useState<"login" | "register">(defaultTab);
    const { execute: login, loading: loadingLogin } = useLogin();
    const { execute: register, loading: loadingRegister } = useCreateUser();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, isLoading, navigate]);

    const {
        register: registerLogin,
        handleSubmit: handleSubmitLogin,
        formState: { errors: loginErrors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginUserSchema),
    });

    const {
        register: registerSignUp,
        handleSubmit: handleSubmitSignUp,
        formState: { errors: registerErrors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerUserSchema),
    });

    const onLoginSubmit = async(data: LoginFormValues) => 
    {
        try 
        {  
            const result = await login(data);

            if(result.success)
            {
                await queryClient.invalidateQueries({ queryKey: ["auth-user"] });
                toast.success("Login efetuado com sucesso.");
                navigate('/dashboard', { replace: true });
            }else{
                toast.error("Não foi possível efetuar o login!")
            }

        } catch (error) {
            toast.error(`Ocorreu um erro ao tentar fazer login.`);
        }
    };

    const onRegisterSubmit = async(data: RegisterFormValues) => 
    {
        try 
        {  
            const result = await register(data);

            if(result.success)
            {
                toast.success("Conta criada com sucesso. Faça o seu login!");
                setActiveTab("login");
            }else{
                toast.error("Não foi possível criar o usuário. Email já existente!")
            }
        } catch (error) {
            toast.error(`Ocorreu um erro ao tentar fazer registro de usuário.`)
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 font-sans">
            <div className="flex flex-col items-center mb-10 text-center">
                <div className="mb-4 flex justify-center items-center h-16 w-auto max-w-70">
                    <img src={logo} alt="Logo Juntos na Meta" className="h-full w-auto object-contain" />
                </div>
                <p className="text-slate-600 max-w-75 italic text-sm">
                    Organize suas finanças e alcance seus objetivos.
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "register")} className="w-full max-w-md">
                <TabsList className="grid w-full grid-cols-2 bg-slate-200/50 rounded-lg">
                    <TabsTrigger value="login">Entrar</TabsTrigger>
                    <TabsTrigger value="register">Criar conta</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                    <form onSubmit={handleSubmitLogin(onLoginSubmit)}>
                        <Card className="border-none shadow-lg rounded-xl">
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl font-bold">Bem-vindo de volta</CardTitle>
                                <CardDescription>Acesse suas metas e controle suas caixinhas.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-1">
                                    <Label htmlFor="email">E-mail</Label>
                                    <Input 
                                        {...registerLogin("email")} 
                                        placeholder="nome@exemplo.com" 
                                        className={loginErrors.email ? "border-red-500 focus-visible:ring-red-400" : "focus-visible:ring-emerald-400"}
                                    />
                                    {loginErrors.email && <span className="text-xs text-red-500 font-medium">{loginErrors.email.message}</span>}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="password">Senha</Label>
                                        <Link to={'/forgot-password'} className="text-[10px] text-emerald-600 hover:underline">Esqueceu sua senha?</Link>
                                    </div>
                                    <Input 
                                        {...registerLogin("password")} 
                                        type="password" 
                                        placeholder="**********" 
                                        className={loginErrors.password ? "border-red-500 focus-visible:ring-red-400" : "focus-visible:ring-emerald-400"}
                                    />
                                    {loginErrors.password && <span className="text-xs text-red-500 font-medium">{loginErrors.password.message}</span>}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all">
                                    {loadingLogin ? 'Entrando...' : 'Entrar no sistema'}
                                </Button>
                            </CardFooter>
                        </Card>
                    </form>
                </TabsContent>

                <TabsContent value="register">
                    <form onSubmit={handleSubmitSignUp(onRegisterSubmit)}>
                        <Card className="border-none shadow-lg rounded-xl">
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl font-bold">Comece a poupar</CardTitle>
                                <CardDescription>Crie sua conta para organizar suas finanças hoje.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-1">
                                    <Label htmlFor="name">Nome completo</Label>
                                    <Input 
                                        {...registerSignUp("name")} 
                                        placeholder="João Silva" 
                                        className={registerErrors.name ? "border-red-500" : "focus-visible:ring-emerald-400"}
                                    />
                                    {registerErrors.name && <span className="text-xs text-red-500">{registerErrors.name.message}</span>}
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="reg-email">E-mail</Label>
                                    <Input 
                                        {...registerSignUp("email")} 
                                        type="email" 
                                        placeholder="joaosilva@gmail.com" 
                                        className={registerErrors.email ? "border-red-500" : "focus-visible:ring-emerald-400"}
                                    />
                                    {registerErrors.email && <span className="text-xs text-red-500">{registerErrors.email.message}</span>}
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="reg-password">Senha</Label>
                                    <Input 
                                        {...registerSignUp("password")} 
                                        type="password" 
                                        placeholder="**********" 
                                        className={registerErrors.password ? "border-red-500" : "focus-visible:ring-emerald-400"}
                                    />
                                    {registerErrors.password && <span className="text-xs text-red-500">{registerErrors.password.message}</span>}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" variant="outline" className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-semibold transition-all">
                                    {loadingRegister ? 'Criando conta...' : 'Criar minha conta'}
                                </Button>
                            </CardFooter>
                        </Card>
                    </form>
                </TabsContent>
            </Tabs>

            <p className="mt-8 text-center text-[10px] text-slate-400 max-w-xs leading-tight uppercase tracking-wider">
                Ao continuar, você concorda com nossos termos de serviço e política de privacidade.
            </p>
        </div>
    );
}