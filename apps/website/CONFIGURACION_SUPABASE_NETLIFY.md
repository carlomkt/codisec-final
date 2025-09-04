# Guía Detallada de Configuración: Supabase con Netlify

Esta guía te proporcionará los pasos detallados para configurar correctamente Supabase junto con Netlify en tu proyecto CODISEC TOTAL, asegurando que funcione sin errores.

## Índice
1. [Preparación inicial](#1-preparación-inicial)
2. [Configuración de Supabase](#2-configuración-de-supabase)
3. [Integración con el proyecto](#3-integración-con-el-proyecto)
4. [Configuración de Netlify](#4-configuración-de-netlify)
5. [Pruebas y verificación](#5-pruebas-y-verificación)
6. [Solución de problemas comunes](#6-solución-de-problemas-comunes)

## 1. Preparación inicial

### 1.1 Requisitos previos
- Una cuenta en [Supabase](https://supabase.com/)
- Una cuenta en [Netlify](https://netlify.com/)
- Tu proyecto subido a un repositorio Git (GitHub, GitLab, Bitbucket)

### 1.2 Instalación de dependencias
Ejecuta el siguiente comando para instalar las dependencias necesarias:

```bash
bun add @supabase/supabase-js
```

## 2. Configuración de Supabase

### 2.1 Crear un proyecto en Supabase
1. Inicia sesión en [Supabase](https://supabase.com/)
2. Haz clic en "New Project"
3. Completa la información requerida:
   - **Nombre**: CODISEC TOTAL
   - **Base de datos**: Crea una contraseña segura
   - **Región**: Selecciona la más cercana a tus usuarios
   - **Plan**: Free tier (para comenzar)
4. Haz clic en "Create new project"

### 2.2 Configurar la base de datos
Una vez creado el proyecto, ve a la sección "SQL Editor" y ejecuta los siguientes scripts:

#### 2.2.1 Tabla de usuarios
```sql
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL UNIQUE,
  nombre TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

#### 2.2.2 Tabla de actividades
```sql
CREATE TABLE actividades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titulo TEXT NOT NULL,
  descripcion TEXT,
  objetivo_estrategico TEXT NOT NULL,
  linea_accion TEXT NOT NULL,
  actividad_estrategica TEXT,
  responsable TEXT NOT NULL,
  aliados TEXT[] DEFAULT '{}',
  meta TEXT NOT NULL,
  medio_verificacion TEXT,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  trimestre TEXT NOT NULL,
  estado TEXT DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en_proceso', 'completada', 'cancelada')),
  avance INTEGER DEFAULT 0 CHECK (avance >= 0 AND avance <= 100),
  observaciones TEXT,
  user_id UUID REFERENCES usuarios(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

#### 2.2.3 Tabla de eventos
```sql
CREATE TABLE eventos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titulo TEXT NOT NULL,
  descripcion TEXT,
  tipo TEXT NOT NULL CHECK (tipo IN ('preventivo', 'codisec')),
  fecha TIMESTAMP WITH TIME ZONE NOT NULL,
  lugar TEXT NOT NULL,
  responsable TEXT NOT NULL,
  estado TEXT DEFAULT 'programado' CHECK (estado IN ('programado', 'realizado', 'cancelado', 'postergado')),
  nueva_fecha TIMESTAMP WITH TIME ZONE,
  observaciones TEXT,
  user_id UUID REFERENCES usuarios(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

### 2.3 Configurar políticas de seguridad (RLS)

#### 2.3.1 Para la tabla usuarios
1. Ve a la sección "Authentication" > "Policies"
2. Habilita RLS para la tabla "usuarios"
3. Crea las siguientes políticas:

- **Política para ver perfiles propios**:
  - Nombre: "Users can view their own profile"
  - Operación: SELECT
  - Expresión: `auth.uid() = id`

- **Política para administradores**:
  - Nombre: "Admins can view all profiles"
  - Operación: SELECT
  - Expresión: `EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

- **Política para actualización**:
  - Nombre: "Admins can update all profiles"
  - Operación: UPDATE
  - Expresión: `EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

#### 2.3.2 Para la tabla actividades
1. Habilita RLS para la tabla "actividades"
2. Crea las siguientes políticas:

- **Política para ver actividades**:
  - Nombre: "Users can view all activities"
  - Operación: SELECT
  - Expresión: `true`

- **Política para crear actividades**:
  - Nombre: "Authenticated users can create activities"
  - Operación: INSERT
  - Expresión: `auth.role() = 'authenticated'`
  - Con verificación: `user_id = auth.uid()`

- **Política para actualizar actividades**:
  - Nombre: "Users can update their own activities or admins can update all"
  - Operación: UPDATE
  - Expresión: `user_id = auth.uid() OR EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

#### 2.3.3 Para la tabla eventos
Configura políticas similares a las de la tabla actividades.

### 2.4 Configurar autenticación
1. Ve a la sección "Authentication" > "Providers"
2. Asegúrate de que el proveedor "Email" esté habilitado
3. Configura las opciones según tus necesidades:
   - Habilita "Confirm email" si deseas verificación de correo
   - Configura el URL de redirección a tu dominio de Netlify (lo obtendrás en el paso 4)

### 2.5 Obtener credenciales de API
1. Ve a la sección "Project Settings" > "API"
2. Anota la "URL" y la "anon key" (clave anónima)
3. **IMPORTANTE**: Estas credenciales son necesarias para el siguiente paso

## 3. Integración con el proyecto

### 3.1 Configurar variables de entorno locales
Crea o actualiza el archivo `.env.local` en la raíz de tu proyecto:

```
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima
```

### 3.2 Implementar el cliente de Supabase
Crea o actualiza el archivo `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

// Obtener las variables de entorno
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verificar que las variables estén definidas
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('⚠️ Las variables de entorno de Supabase no están configuradas. La aplicación puede no funcionar correctamente.');
}

// Crear el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para usuarios
export type User = {
  id: string;
  email: string;
  nombre: string;
  role: 'admin' | 'user';
  created_at: string;
};

// Función para verificar si el usuario está autenticado
export const isAuthenticated = async () => {
  const { data } = await supabase.auth.getSession();
  return !!data.session;
};

// Función para obtener el usuario actual
export const getCurrentUser = async () => {
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  
  // Obtener datos adicionales del usuario desde la tabla usuarios
  const { data: userData, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', data.user.id)
    .single();
    
  if (error || !userData) {
    console.error('Error al obtener datos del usuario:', error);
    return null;
  }
  
  return userData as User;
};

// Función para obtener el rol del usuario
export const getUserRole = async (): Promise<'admin' | 'user' | null> => {
  const user = await getCurrentUser();
  return user?.role || null;
};

// Función para registrar actividades del usuario (logs)
export const logUserActivity = async (action: string, details: object) => {
  const { data: user } = await supabase.auth.getUser();
  
  if (!user.user) {
    return { data: null, error: new Error('Usuario no autenticado') };
  }
  
  const { data, error } = await supabase
    .from('logs')
    .insert([
      {
        user_id: user.user.id,
        action,
        details
      }
    ]);
    
  return { data, error };
};
```

### 3.3 Implementar el contexto de autenticación
Crea o actualiza el archivo `src/lib/AuthContext.tsx`:

```typescript
import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, User, getCurrentUser } from './supabase';
import { Session } from '@supabase/supabase-js';

interface AuthContextType {
  session: Session | null;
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
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<'admin' | 'user' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar la sesión actual al montar el componente
    const loadSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        setSession(data.session);
        
        if (data.session) {
          const userData = await getCurrentUser();
          setUser(userData);
          setUserRole(userData?.role || null);
        }
      } catch (error) {
        console.error('Error al cargar la sesión:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadSession();
    
    // Suscribirse a cambios en la autenticación
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log(`Evento de autenticación: ${event}`);
      setSession(session);
      
      if (session) {
        const userData = await getCurrentUser();
        setUser(userData);
        setUserRole(userData?.role || null);
      } else {
        setUser(null);
        setUserRole(null);
      }
      
      setLoading(false);
    });
    
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Función para cargar datos del usuario
  async function loadUserData(userId: string) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error) throw error;
      
      setUser(data as User);
      setUserRole(data.role);
    } catch (error) {
      console.error('Error al cargar datos del usuario:', error);
      setUser(null);
      setUserRole(null);
    }
  }

  // Iniciar sesión
  async function signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      
      if (data.user) {
        await loadUserData(data.user.id);
      }
      
      return { error: null };
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      return { error };
    }
  }

  // Registrar nuevo usuario
  async function signUp(email: string, password: string, userData: Partial<User>) {
    try {
      // 1. Crear el usuario en Auth
      const { data, error } = await supabase.auth.signUp({
        email,
        password
      });
      
      if (error) throw error;
      if (!data.user) throw new Error('No se pudo crear el usuario');
      
      // 2. Insertar datos adicionales en la tabla usuarios
      const { error: profileError } = await supabase
        .from('usuarios')
        .insert([
          {
            id: data.user.id,
            email,
            nombre: userData.nombre || email.split('@')[0],
            role: userData.role || 'user'
          }
        ]);
        
      if (profileError) throw profileError;
      
      // 3. Cargar los datos del usuario
      await loadUserData(data.user.id);
      
      return { error: null };
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      return { error };
    }
  }

  // Cerrar sesión
  async function signOut() {
    await supabase.auth.signOut();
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
```

## 4. Configuración de Netlify

### 4.1 Preparar el archivo netlify.toml
Asegúrate de tener un archivo `netlify.toml` configurado correctamente:

```toml
[build]
  command = "bun run build"
  publish = "dist"

[dev]
  command = "bun run dev"
  port = 5173
  publish = "dist"

# Configuración para SPA (Single Page Application)
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 4.2 Configurar el despliegue en Netlify
1. Inicia sesión en [Netlify](https://netlify.com/)
2. Haz clic en "New site from Git"
3. Conecta tu repositorio Git
4. Configura las opciones de despliegue:
   - **Base directory**: `apps/website` (si estás en un monorepo)
   - **Build command**: `bun run build`
   - **Publish directory**: `dist`
5. Haz clic en "Deploy site"

### 4.3 Configurar variables de entorno en Netlify
1. Una vez desplegado el sitio, ve a "Site settings" > "Environment variables"
2. Agrega las siguientes variables:
   - `VITE_SUPABASE_URL`: Tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY`: Tu clave anónima de Supabase
3. Haz clic en "Save" y luego en "Deploy site" para aplicar los cambios

### 4.4 Configurar URL de redirección en Supabase
1. Obtén la URL de tu sitio de Netlify (por ejemplo, `https://tu-sitio.netlify.app`)
2. Ve a tu proyecto de Supabase > "Authentication" > "URL Configuration"
3. Agrega tu URL de Netlify como "Site URL" y en "Redirect URLs"
4. Guarda los cambios

## 5. Pruebas y verificación

### 5.1 Verificar la conexión
1. Abre tu sitio desplegado en Netlify
2. Intenta registrar un nuevo usuario
3. Verifica que puedas iniciar sesión correctamente

### 5.2 Verificar funcionalidades
1. Crea algunas actividades o eventos de prueba
2. Verifica que los datos se guarden correctamente en Supabase
3. Comprueba que los permisos y roles funcionen según lo esperado

## 6. Solución de problemas comunes

### 6.1 Error "supabaseUrl is required"
**Problema**: El cliente de Supabase no puede inicializarse porque no encuentra las variables de entorno.

**Solución**:
1. Verifica que hayas configurado correctamente las variables de entorno en Netlify
2. Asegúrate de que los nombres de las variables sean exactamente `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
3. Vuelve a desplegar el sitio después de configurar las variables

### 6.2 Error "User not found" o "Role not found"
**Problema**: No se pueden obtener los datos del usuario después de la autenticación.

**Solución**:
1. Verifica que la tabla `usuarios` exista en Supabase
2. Asegúrate de que las políticas RLS permitan la lectura de datos
3. Comprueba que el usuario se esté insertando correctamente en la tabla `usuarios` después del registro

### 6.3 Error "CORS policy"
**Problema**: Las solicitudes a Supabase fallan debido a políticas CORS.

**Solución**:
1. Verifica que hayas configurado correctamente la URL de tu sitio en Supabase > "API" > "Settings" > "API Settings"
2. Agrega tu dominio de Netlify a la lista de dominios permitidos

### 6.4 Error en despliegue de Netlify
**Problema**: El despliegue falla con errores de compilación.

**Solución**:
1. Revisa los logs de despliegue en Netlify
2. Asegúrate de que todas las dependencias estén correctamente instaladas
3. Verifica que la configuración de compilación sea correcta para tu proyecto
4. Prueba la compilación localmente antes de desplegar

### 6.5 Error "Unauthorized" en operaciones de Supabase
**Problema**: Las operaciones en Supabase fallan con errores de autorización.

**Solución**:
1. Verifica que las políticas RLS estén correctamente configuradas
2. Asegúrate de que el usuario esté autenticado antes de realizar operaciones
3. Comprueba que el rol del usuario tenga los permisos necesarios

## Conclusión

Si sigues estos pasos detallados, tendrás una integración sólida y sin errores entre Supabase y Netlify para tu aplicación CODISEC TOTAL. Recuerda siempre probar cada funcionalidad después de la configuración para asegurarte de que todo funcione correctamente.

Para cualquier problema adicional, consulta la [documentación oficial de Supabase](https://supabase.com/docs) o la [documentación de Netlify](https://docs.netlify.com/).