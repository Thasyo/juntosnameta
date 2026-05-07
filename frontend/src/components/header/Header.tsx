import { User, Menu, LayoutDashboard, LogOut, BookOpen, ShoppingBag, Zap, Settings, ShieldCheck } from "lucide-react";
import logo1 from "../../assets/logo1.png";
import logo2 from "../../assets/logo2.png";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";
import { ProfileModal } from "../user/ProfileModal";
import { useState } from "react";

export const Header = () =>
{
  const { signOut, data } = useAuth();
  const [open, setOpen] = useState(false);
  const isAdmin = data?.user?.role === "ADMIN";

  const navLinks = [
    { label: "Minhas Metas", href: "/dashboard", icon: LayoutDashboard },
    { label: "Blog", href: "/blog", icon: BookOpen },
    { label: "Loja", href: "/store", icon: ShoppingBag },
    { label: "Planos", href: "/pricing", icon: Zap },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-green-200 shadow-sm bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="w-full flex h-16 items-center justify-between px-6 sm:px-8">

        <div className="flex items-center gap-8">
          <Link to={'/dashboard'} className="flex items-center h-16 w-48 overflow-hidden">
            <img
                src={logo1}
                alt="Juntos na Meta"
                className="h-25 w-auto object-contain transition-transform scale-115"
            />
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 mr-4">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} className="flex gap-2 text-sm font-medium hover:text-emerald-600 transition-colors">
                <link.icon className="h-5 w-5" /> {link.label}
              </Link>
            ))}
          </nav>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-slate-100">
                <User className="h-5 w-5 text-emerald-700" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{data?.user?.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{data?.user?.email}</p>
                  {isAdmin && (
                    <span className="text-xs text-purple-600 font-semibold">Administrador</span>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <ProfileModal>
                <button className="w-full text-left px-2 py-1 text-sm">Perfil</button>
              </ProfileModal>
              <DropdownMenuItem asChild>
                <Link to="/account/subscription" className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4" /> Minha Assinatura
                </Link>
              </DropdownMenuItem>
              {isAdmin && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/admin" className="flex items-center gap-2 text-sm text-purple-600">
                      <ShieldCheck className="h-4 w-4" /> Painel Admin
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive hover:cursor-pointer" onClick={signOut}>Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden bg-slate-100">
                <Menu className="h-6 w-6 text-green-800" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-75 sm:w-100 [&>button]:hidden">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="flex items-center justify-start">
                    <img
                        src={logo2}
                        alt="Juntos na Meta"
                        className="h-12 w-auto object-contain scale-150 transition-transform"
                    />
                    <span className="text-xl font-bold text-emerald-600 tracking-tight">
                        Juntos na Meta
                    </span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                    Menu de navegação lateral.
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-6 py-6 px-2">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-3 opacity-70">Navegação</p>
                  {navLinks.map((link) => (
                    <Link key={link.href} to={link.href} onClick={() => setOpen(false)} className="flex gap-2 px-3 py-2 text-sm font-medium hover:text-emerald-600 transition-colors">
                      <link.icon className="h-5 w-5" /> {link.label}
                    </Link>
                  ))}
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-3 opacity-70">Conta</p>
                  <ProfileModal>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md hover:bg-slate-100">
                      <Settings className="h-5 w-5" /> Perfil
                    </a>
                  </ProfileModal>
                  <Link to="/account/subscription" onClick={() => setOpen(false)} className="flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md hover:bg-slate-100">
                    <Zap className="h-5 w-5" /> Minha Assinatura
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md hover:bg-slate-100 text-purple-600">
                      <ShieldCheck className="h-5 w-5" /> Painel Admin
                    </Link>
                  )}
                  <button onClick={signOut} className="w-full flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md text-destructive hover:bg-destructive/10 transition-all">
                    <LogOut className="h-5 w-5" /> Sair
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
