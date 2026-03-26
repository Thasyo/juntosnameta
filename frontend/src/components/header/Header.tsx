import { User, Menu, LayoutDashboard, Target, History, Settings, LogOut } from "lucide-react";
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

export const Header = () => {
  const navLinks = [
    { label: "Dashboard", href: "#", icon: LayoutDashboard },
    { label: "Metas", href: "#", icon: Target },
    { label: "Histórico", href: "#", icon: History },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-green-200 shadow-sm bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="w-full flex h-16 items-center justify-between px-6 sm:px-8">
        
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center h-16 w-48 overflow-hidden">
            <img 
                src={logo1}
                alt="Juntos na Meta" 
                className="h-25 w-auto object-contain transition-transform scale-115" 
            />
          </a>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6 mr-4">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm font-medium hover:text-emerald-600 transition-colors">
                {link.label}
              </a>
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
                  <p className="text-sm font-medium leading-none">Seu Nome</p>
                  <p className="text-xs leading-none text-muted-foreground">usuario@email.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Perfil</DropdownMenuItem>
              <DropdownMenuItem>Configurações</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet>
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
                    Menu de navegação lateral para acessar dashboard, metas e configurações.
                </SheetDescription>
              </SheetHeader>
              
              <div className="flex flex-col gap-6 py-6 px-2">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-3 opacity-70">Navegação</p>
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md hover:bg-emerald-50 hover:text-emerald-700 transition-all"
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-3 mb-3 opacity-70">Conta</p>
                  <a href="#" className="flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md hover:bg-slate-100">
                    <Settings className="h-5 w-5" /> Configurações
                  </a>
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-md font-medium rounded-md text-destructive hover:bg-destructive/10 transition-all">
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