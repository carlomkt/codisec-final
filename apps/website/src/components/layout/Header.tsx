import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Calendar, 
  ClipboardList, 
  Home, 
  LogOut, 
  Menu, 
  Settings, 
  Users, 
  X 
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

const MainLogo = () => (
  <div className="flex items-center gap-2">
    <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
      <div className="text-primary-foreground font-bold">CT</div>
    </div>
    <div className="font-bold text-foreground">CODISEC TOTAL</div>
  </div>
);

interface HeaderProps {
  isAuthenticated?: boolean;
}

export default function Header({ isAuthenticated = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const navItems = isAuthenticated ? [
    { label: 'Dashboard', href: '/dashboard', icon: <BarChart3 className="h-5 w-5" /> },
    { label: 'Actividades', href: '/actividades', icon: <ClipboardList className="h-5 w-5" /> },
    { label: 'Agenda', href: '/agenda', icon: <Calendar className="h-5 w-5" /> },
    { label: 'Consolidación', href: '/consolidacion', icon: <BarChart3 className="h-5 w-5" /> },
    { label: 'Administración', href: '/admin/responsables', icon: <Settings className="h-5 w-5" /> },
  ] : [
    { label: 'Inicio', href: '/', icon: <Home className="h-5 w-5" /> },
    { label: 'Acceder', href: '/login', icon: <Users className="h-5 w-5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <MainLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <div className="flex gap-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={cn(
                  "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors",
                  window.location.pathname === item.href && "text-foreground font-medium"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          
          {isAuthenticated && (
            <Button variant="outline" size="sm" asChild>
              <Link to="/" className="flex items-center gap-1">
                <LogOut className="h-4 w-4" />
                <span>Salir</span>
              </Link>
            </Button>
          )}
          
          {!isAuthenticated && (
            <Button asChild>
              <Link to="/login">Acceder</Link>
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        {isMobile && (
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="sm:max-w-xs w-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <MainLogo />
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-md text-foreground hover:bg-muted transition-colors",
                        window.location.pathname === item.href && "bg-muted font-medium"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  ))}
                  
                  {isAuthenticated && (
                    <Button variant="outline" className="mt-4" asChild>
                      <Link to="/" className="flex items-center gap-2">
                        <LogOut className="h-5 w-5" />
                        <span>Cerrar Sesión</span>
                      </Link>
                    </Button>
                  )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </header>
  );
}