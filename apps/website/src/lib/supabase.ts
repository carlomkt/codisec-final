// Tipos para usuarios
export type User = {
  id: string;
  email: string;
  nombre: string;
  role: 'admin' | 'user';
  created_at: string;
};

// Mock de datos para usuarios
const mockUsuarios: User[] = [
  {
    id: 'mock-user-id-1',
    email: 'admin@codisec.gob.pe',
    nombre: 'Administrador CODISEC',
    role: 'admin',
    created_at: '2025-01-01T00:00:00.000Z'
  },
  {
    id: 'mock-user-id-2',
    email: 'usuario@codisec.gob.pe',
    nombre: 'Usuario Regular',
    role: 'user',
    created_at: '2025-01-15T00:00:00.000Z'
  }
];

// Mock completo del cliente supabase - completamente desacoplado de Supabase real
export const supabase = {
  auth: {
    getSession: async () => {
      console.log('[MOCK] Obteniendo sesión simulada');
      const mockSession = localStorage.getItem('mockSession');
      return {
        data: {
          session: mockSession ? JSON.parse(mockSession) : null
        },
        error: null
      };
    },
    getUser: async () => {
      console.log('[MOCK] Obteniendo usuario simulado');
      const mockSession = localStorage.getItem('mockSession');
      if (!mockSession) return { data: { user: null }, error: null };
      
      const { user } = JSON.parse(mockSession);
      return { data: { user }, error: null };
    },
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      console.log('[MOCK] Iniciando sesión simulada', { email });
      // Para el prototipo, aceptamos cualquier credencial
      const mockUser = {
        id: 'mock-user-id',
        email,
        nombre: email.split('@')[0] || 'Usuario Demo',
        role: 'admin',
        created_at: new Date().toISOString()
      };
      
      const mockSession = {
        user: mockUser,
        access_token: 'mock-token',
        refresh_token: 'mock-refresh-token',
        expires_at: Date.now() + 3600 * 1000
      };
      
      localStorage.setItem('mockSession', JSON.stringify(mockSession));
      return { data: { user: mockUser, session: mockSession }, error: null };
    },
    signUp: async ({ email, password, options }: any) => {
      console.log('[MOCK] Registrando usuario simulado', { email });
      const mockUser = {
        id: `mock-user-id-${Date.now()}`,
        email,
        nombre: options?.data?.nombre || email.split('@')[0],
        role: 'user',
        created_at: new Date().toISOString()
      };
      
      return { data: { user: mockUser }, error: null };
    },
    signOut: async () => {
      console.log('[MOCK] Cerrando sesión simulada');
      localStorage.removeItem('mockSession');
      return { error: null };
    },
    onAuthStateChange: (callback: any) => {
      console.log('[MOCK] Configurando listener de autenticación simulado');
      // Mock de la suscripción a cambios de autenticación
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              console.log('[MOCK] Cancelando suscripción simulada');
            }
          }
        }
      };
    }
  },
  from: (table: string) => {
    console.log(`[MOCK] Accediendo a tabla simulada: ${table}`);
    return {
      select: (columns: string) => {
        console.log(`[MOCK] Seleccionando columnas: ${columns}`);
        return {
          eq: (column: string, value: any) => {
            console.log(`[MOCK] Filtrando por ${column} = ${value}`);
            return {
              single: async () => {
                if (table === 'usuarios') {
                  const user = mockUsuarios.find(u => u[column as keyof User] === value);
                  return { data: user || null, error: null };
                }
                return { data: null, error: null };
              },
              order: (orderColumn: string, { ascending }: { ascending: boolean }) => {
                return {
                  async then(callback: (result: any) => void) {
                    if (table === 'usuarios') {
                      const sortedUsers = [...mockUsuarios].sort((a, b) => {
                        if (ascending) {
                          return a[orderColumn as keyof User] > b[orderColumn as keyof User] ? 1 : -1;
                        } else {
                          return a[orderColumn as keyof User] < b[orderColumn as keyof User] ? 1 : -1;
                        }
                      });
                      callback({ data: sortedUsers, error: null });
                    } else {
                      callback({ data: [], error: null });
                    }
                  }
                };
              }
            };
          },
          order: (orderColumn: string, { ascending }: { ascending: boolean }) => {
            console.log(`[MOCK] Ordenando por ${orderColumn}`);
            return {
              async then(callback: (result: any) => void) {
                if (table === 'usuarios') {
                  const sortedUsers = [...mockUsuarios].sort((a, b) => {
                    if (ascending) {
                      return a[orderColumn as keyof User] > b[orderColumn as keyof User] ? 1 : -1;
                    } else {
                      return a[orderColumn as keyof User] < b[orderColumn as keyof User] ? 1 : -1;
                    }
                  });
                  callback({ data: sortedUsers, error: null });
                } else {
                  callback({ data: [], error: null });
                }
              }
            };
          }
        };
      },
      insert: async (data: any[]) => {
        console.log(`[MOCK] Insertando datos en ${table}`, data);
        if (table === 'usuarios') {
          // Simular inserción
          mockUsuarios.push(data[0] as User);
        }
        return { data, error: null };
      },
      update: async (data: any) => {
        console.log(`[MOCK] Actualizando datos en ${table}`, data);
        return {
          eq: async (column: string, value: any) => {
            if (table === 'usuarios') {
              const userIndex = mockUsuarios.findIndex(u => u[column as keyof User] === value);
              if (userIndex >= 0) {
                mockUsuarios[userIndex] = { ...mockUsuarios[userIndex], ...data };
              }
            }
            return { data, error: null };
          }
        };
      },
      delete: () => {
        console.log(`[MOCK] Eliminando datos de ${table}`);
        return {
          eq: async (column: string, value: any) => {
            if (table === 'usuarios') {
              const userIndex = mockUsuarios.findIndex(u => u[column as keyof User] === value);
              if (userIndex >= 0) {
                mockUsuarios.splice(userIndex, 1);
              }
            }
            return { data: null, error: null };
          }
        };
      }
    };
  }
};

// Función para verificar si el usuario está autenticado (mock)
export const isAuthenticated = async () => {
  console.log('[MOCK] Verificando autenticación simulada');
  // Para el prototipo, verificamos si existe una sesión mock en localStorage
  const mockSession = localStorage.getItem('mockSession');
  return !!mockSession;
};

// Función para obtener el usuario actual (mock)
export const getCurrentUser = async () => {
  console.log('[MOCK] Obteniendo usuario actual simulado');
  // Para el prototipo, obtenemos el usuario mock de localStorage
  const mockSession = localStorage.getItem('mockSession');
  if (!mockSession) return null;
  return JSON.parse(mockSession).user;
};

// Función para obtener el rol del usuario (mock)
export const getUserRole = async (): Promise<'admin' | 'user' | null> => {
  console.log('[MOCK] Obteniendo rol de usuario simulado');
  // Para el prototipo, obtenemos el rol del usuario mock de localStorage
  const mockSession = localStorage.getItem('mockSession');
  if (!mockSession) return null;
  
  const user = JSON.parse(mockSession).user;
  return user?.role || 'user';
};

// Función para registrar actividades del usuario (logs) (mock)
export const logUserActivity = async (action: string, details: object) => {
  console.log('[MOCK] Actividad registrada:', {
    action,
    details,
    timestamp: new Date().toISOString()
  });
  
  // Simulamos una respuesta exitosa
  return { data: true, error: null };
};