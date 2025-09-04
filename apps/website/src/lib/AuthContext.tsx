import { createContext, useContext, useEffect, useState } from 'react';
import { User } from './supabase';

// Definición de tipo para Session simulado
interface MockSession {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

interface AuthContextType {
  session: MockSession | null;
  user: User | null;
  userRole: 'admin' | 'user' | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, userData: Partial<User>) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<MockSession | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<'admin' | 'user' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Para el prototipo, simulamos la autenticación con datos mock
    const mockSessionStr = localStorage.getItem('mockSession');
    const mockSession = mockSessionStr ? JSON.parse(mockSessionStr) : null;
    
    setSession(mockSession);
    if (mockSession) {
      const mockUser = {
        id: 'mock-user-id',
        email: mockSession.user?.email || 'demo@codisec.gob.pe',
        nombre: mockSession.user?.nombre || 'Usuario Demo',
        role: mockSession.user?.role || 'admin',
        created_at: new Date().toISOString()
      };
      setUser(mockUser as User);
      setUserRole(mockUser.role);
    }
    setLoading(false);
    
    // No hay necesidad de una suscripción real para el prototipo
    return () => {};
  }, []);

  // Función simulada para cargar datos del usuario
  async function loadUserData(userId: string) {
    try {
      // Para el prototipo, usamos datos simulados
      const mockUser = {
        id: userId || 'mock-user-id',
        email: 'demo@codisec.gob.pe',
        nombre: 'Usuario Demo',
        role: 'admin' as const,
        created_at: new Date().toISOString()
      };
      
      setUser(mockUser as User);
      setUserRole(mockUser.role);
    } catch (error) {
      console.error('Error simulando datos del usuario:', error);
      setUser(null);
      setUserRole(null);
    }
  }

  // Iniciar sesión simulado
  async function signIn(email: string, password: string) {
    try {
      // Para el prototipo, aceptamos cualquier credencial
      const mockUser = {
        id: 'mock-user-id',
        email: email || 'demo@codisec.gob.pe',
        nombre: email.split('@')[0] || 'Usuario Demo',
        role: 'admin' as const,
        created_at: new Date().toISOString()
      };
      
      const mockSession = {
        user: mockUser,
        access_token: 'mock-token',
        refresh_token: 'mock-refresh-token',
        expires_at: Date.now() + 3600 * 1000
      };
      
      localStorage.setItem('mockSession', JSON.stringify(mockSession));
      setSession(mockSession as MockSession);
      setUser(mockUser as User);
      setUserRole(mockUser.role);
      setLoading(false);
      
      return { error: null };
    } catch (error) {
      return { error };
    }
  }

  // Registrar nuevo usuario simulado
  async function signUp(email: string, password: string, userData: Partial<User>) {
    try {
      // Para el prototipo, simulamos un registro exitoso
      const mockUser = {
        id: 'new-mock-user-id',
        email: email,
        nombre: userData.nombre || 'Nuevo Usuario',
        role: userData.role || 'user',
        created_at: new Date().toISOString()
      };
      
      const mockSession = {
        user: mockUser,
        access_token: 'mock-token',
        refresh_token: 'mock-refresh-token',
        expires_at: Date.now() + 3600 * 1000
      };
      
      localStorage.setItem('mockSession', JSON.stringify(mockSession));
      setSession(mockSession as MockSession);
      setUser(mockUser as User);
      setUserRole(mockUser.role as 'admin' | 'user');
      setLoading(false);
      
      return { error: null };
    } catch (error) {
      return { error };
    }
  }

  // Cerrar sesión simulado
  async function signOut() {
    localStorage.removeItem('mockSession');
    setSession(null);
    setUser(null);
    setUserRole(null);
  }

  // Verificar si es administrador
  function isAdmin() {
    return userRole === 'admin';
  }

  const value = {
    session,
    user,
    userRole,
    loading,
    signIn,
    signUp,
    signOut,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}