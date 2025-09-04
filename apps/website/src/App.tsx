import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./lib/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Actividades from "./pages/Actividades";
import Agenda from "./pages/Agenda";
import Consolidacion from "./pages/Consolidacion";
import Responsables from "./pages/admin/Responsables";
import Distritos from "./pages/admin/Distritos";
import Trimestres from "./pages/admin/Trimestres";
import Usuarios from "./pages/admin/Usuarios";
import ErrorPage from "./pages/ErrorPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <ThemeSwitcher />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/actividades" element={<Actividades />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/consolidacion" element={<Consolidacion />} />
            <Route path="/admin/responsables" element={<Responsables />} />
            <Route path="/admin/distritos" element={<Distritos />} />
            <Route path="/admin/trimestres" element={<Trimestres />} />
            <Route path="/admin/usuarios" element={<Usuarios />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;