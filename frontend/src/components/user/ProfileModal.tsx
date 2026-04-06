import { Loader2, User, Mail } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

import { Button } from "../ui/button";
import { useAuth } from "../../hooks/auth/useAuth";
import { useState } from "react";
import { useUpdateUser } from "../../hooks/user/useUpdateUser";
import { useNavigate } from "react-router-dom";
import { updateUserSchema } from "../../services/validations/userSchema";

export function ProfileModal({ children }: { children: React.ReactNode })
{
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const { data, isAuthenticated, isLoading } = useAuth();
    const { execute: updateUser } = useUpdateUser();
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [isEditingName, setIsEditingName] = useState(false);
    const [email, setEmail] = useState(data.user.email);
    const [userName, setUserName] = useState(data.user.name);


    const handleOpen = async (state: boolean) =>
    {
        setOpen(state);

        if (state) 
        {
            if (isAuthenticated) 
            {

            } else {
                toast.error("Erro ao carregar perfil.");
            }
        }
    };

    const handleUpdateEmail = async() => 
    {
        if (email === data.user.email) 
        {
            setIsEditingEmail(false);
            return;
        }

        const resultValidation = updateUserSchema.pick({ email: true }).safeParse({ email });

        if (!resultValidation.success) {
            toast.error(resultValidation.error?._zod.def[0].message);
            setEmail(data.user.email);
            setIsEditingEmail(false);
            return;
        }

        data.user.email = email;

        const result = await updateUser(data.user.id, data.user);

        if (result.success)
        {
            toast.success("Email atualizado!");
            navigate('/');
        } else {
            toast.error("Erro ao atualizar email.");
            setEmail(data.user.email);
        }

        setIsEditingEmail(false);
    };

    const handleUpdateName = async() =>
    {
        if(userName === data.user.name)
        {
            setIsEditingName(false);
            return;
        }

        const resultValidation = updateUserSchema.pick({ name: true }).safeParse({ name: userName });

        console.log(resultValidation.error?._zod.def[0].message);

        if (!resultValidation.success) {
            toast.error(resultValidation.error?._zod.def[0].message);
            setUserName(data.user.name);
            setIsEditingName(false);
            return;
        }

        data.user.name = userName;

        const result = await updateUser(data.user.id, data.user);

        if (result.success)
        {
            toast.success("Nome atualizado!");
            navigate('/');
        } else {
            toast.error("Erro ao atualizar nome.");
            setUserName(data.user.name);
        }

        setIsEditingName(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpen}>
        <DialogTrigger asChild>
            {children}
        </DialogTrigger>

        <DialogContent className="sm:max-w-md">
            <DialogHeader>
            <DialogTitle className="font-bold text-xl">Meu Perfil</DialogTitle>
            <DialogDescription className="text-center">
                Oi, {data.user.name.split(' ')[0]}! Tudo certo por aqui? Se precisar mudar algo no seu perfil, é só editar os campos abaixo e salvar.
            </DialogDescription>
            </DialogHeader>

            {isLoading ? (
            <div className="flex justify-center py-10">
                <Loader2 className="animate-spin" />
            </div>
            ) : (
            <div className="space-y-6">

                <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                    <User className="text-emerald-600" />
                </div>

                <div className="text-center">
                    <p className="font-semibold text-lg">{data.user.name}</p>
                </div>
                </div>

                <div className="space-y-3 text-sm">
                    <div className="font-semibold text-gray-700 pb-2 border-b">Editar informações: </div>
                    <div className="flex items-center gap-2 text-gray-600">
                        {isEditingEmail ? (
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoFocus
                                className="border rounded px-2 py-1 text-sm w-full outline-none focus:ring-2 focus:ring-emerald-500"
                                onBlur={handleUpdateEmail}
                                onKeyDown={(e) => {
                                if (e.key === "Enter") handleUpdateEmail();
                                if (e.key === "Escape") {
                                    setEmail(data.user.email);
                                    setIsEditingEmail(false);
                                }
                                }}
                            />
                            ) : (
                            <span
                                className="flex gap-2 cursor-pointer hover:text-emerald-600 transition-colors"
                                onClick={() => setIsEditingEmail(true)}
                            >
                                <Mail />
                                {email}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                        {isEditingName ? (
                            <input
                                type="text"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                autoFocus
                                className="border rounded px-2 py-1 text-sm w-full outline-none focus:ring-2 focus:ring-emerald-500"
                                onBlur={handleUpdateName}
                                onKeyDown={(e) => {
                                if (e.key === "Enter") handleUpdateName();
                                if (e.key === "Escape") {
                                    setUserName(data.user.name);
                                    setIsEditingName(false);
                                }
                                }}
                            />
                            ) : (
                            <span
                                className="flex gap-2 cursor-pointer hover:text-emerald-600 transition-colors"
                                onClick={() => setIsEditingName(true)}
                            >
                                <User />
                                {userName}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                    >
                        Fechar
                    </Button>
                </div>
            </div>
            )}
        </DialogContent>
        </Dialog>
    );
}