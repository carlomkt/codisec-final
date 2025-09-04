import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { cn } from '@/lib/utils';

interface RootLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  isAuthenticated?: boolean;
}

export default function RootLayout({
  children,
  showSidebar = false,
  isAuthenticated = false,
}: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={isAuthenticated} />
      <div className="flex-1 flex">
        {showSidebar && (
          <aside className="hidden md:block">
            <Sidebar />
          </aside>
        )}
        <main className={cn("flex-1", showSidebar && "md:ml-0")}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}