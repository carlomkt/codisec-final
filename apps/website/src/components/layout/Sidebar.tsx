import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Map,
  Settings,
  Users,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const location = useLocation();
  const [openSection, setOpenSection] = useState<string | null>('admin');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isAdminSection = location.pathname.startsWith('/admin');

  const mainNavItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: <BarChart3 className="h-5 w-5" />,
    },
    {
      title: 'Actividades',
      href: '/actividades',
      icon: <ClipboardList className="h-5 w-5" />,
    },
    {
      title: 'Agenda',
      href: '/agenda',
      icon: <Calendar className="h-5 w-5" />,
    },
    {
      title: 'Consolidación',
      href: '/consolidacion',
      icon: <BarChart3 className="h-5 w-5" />,
    },
  ];

  const adminSubitems = [
    {
      title: 'Usuarios',
      href: '/admin/usuarios',
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: 'Responsables',
      href: '/admin/responsables',
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: 'Distritos',
      href: '/admin/distritos',
      icon: <Map className="h-4 w-4" />,
    },
    {
      title: 'Trimestres',
      href: '/admin/trimestres',
      icon: <Calendar className="h-4 w-4" />,
    },
  ];

  return (
    <div className={cn("pb-12 w-64 border-r border-border", className)}>
      <div className="space-y-4 py-4">
        <div className="px-4 py-2">
          <h2 className="mb-2 px-2 text-lg font-semibold tracking-tight">
            Menú Principal
          </h2>
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <Button
                key={item.href}
                variant={isActive(item.href) ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isActive(item.href) && "bg-secondary/20"
                )}
                asChild
              >
                <Link to={item.href} className="flex items-center">
                  {item.icon}
                  <span className="ml-2">{item.title}</span>
                </Link>
              </Button>
            ))}

            <div className="space-y-1">
              <Button
                variant={isAdminSection ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isAdminSection && "bg-secondary/20"
                )}
                onClick={() => toggleSection('admin')}
              >
                <Settings className="h-5 w-5" />
                <span className="ml-2">Administración</span>
                {openSection === 'admin' ? (
                  <ChevronDown className="h-4 w-4 ml-auto" />
                ) : (
                  <ChevronRight className="h-4 w-4 ml-auto" />
                )}
              </Button>

              {openSection === 'admin' && (
                <div className="pl-4 space-y-1">
                  {adminSubitems.map((item) => (
                    <Button
                      key={item.href}
                      variant={isActive(item.href) ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        isActive(item.href) && "bg-secondary/20"
                      )}
                      size="sm"
                      asChild
                    >
                      <Link to={item.href}>
                        {item.icon}
                        <span className="ml-2">{item.title}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}