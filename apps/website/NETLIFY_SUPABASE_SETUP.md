# Guía Detallada de Configuración: Netlify + Supabase

Esta guía proporciona instrucciones paso a paso para configurar y desplegar CODISEC TOTAL utilizando Netlify para el frontend y Supabase como backend.

## 1. Configuración de Supabase

### 1.1 Crear una cuenta y proyecto en Supabase

1. Vaya a [Supabase](https://supabase.com/) y cree una cuenta si aún no tiene una
2. Una vez iniciada la sesión, haga clic en "New Project"
3. Seleccione una organización o cree una nueva
4. Complete la información del proyecto:
   - Nombre: CODISEC TOTAL
   - Base de datos: Elija una contraseña segura para el usuario postgres
   - Región: Seleccione la más cercana a sus usuarios
   - Plan de precios: Free tier (para comenzar)
5. Haga clic en "Create new project" y espere a que se complete la creación

### 1.2 Configurar la base de datos

Una vez creado el proyecto, vaya a la sección "SQL Editor" y ejecute los siguientes scripts:

#### Crear tabla de usuarios
```sql
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL UNIQUE,
  nombre TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

#### Crear tabla de logs
```sql
CREATE TABLE logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES usuarios(id),
  action TEXT NOT NULL,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

### 1.3 Configurar políticas de seguridad (RLS)

Vaya a la sección "Authentication" > "Policies" y configure las siguientes políticas:

#### Para la tabla usuarios:

1. Habilite RLS para la tabla usuarios
2. Cree una nueva política:
   - Nombre: "Users can view their own profile"
   - Operación: SELECT
   - Usando expresión: `auth.uid() = id`

3. Cree otra política:
   - Nombre: "Admins can view all profiles"
   - Operación: SELECT
   - Usando expresión: `EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

4. Cree otra política:
   - Nombre: "Admins can update all profiles"
   - Operación: UPDATE
   - Usando expresión: `EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

#### Para la tabla logs:

1. Habilite RLS para la tabla logs
2. Cree una nueva política:
   - Nombre: "Users can create logs"
   - Operación: INSERT
   - Usando expresión: `auth.uid() = user_id`

3. Cree otra política:
   - Nombre: "Admins can view all logs"
   - Operación: SELECT
   - Usando expresión: `EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin')`

### 1.4 Configurar autenticación

1. Vaya a la sección "Authentication" > "Providers"
2. Asegúrese de que el proveedor "Email" esté habilitado
3. Si desea permitir la confirmación de correo electrónico (recomendado):
   - Habilite "Confirm email"
   - Configure el URL de redirección a su dominio de Netlify (lo obtendrá después)

### 1.5 Obtener las credenciales de API

1. Vaya a la sección "Project Settings" > "API"
2. Anote la "URL" y la "anon key" (clave anónima)
3. Las necesitará para configurar el frontend

## 2. Despliegue en Netlify

### 2.1 Preparar el repositorio

1. Asegúrese de que su repositorio esté en GitHub, GitLab o Bitbucket
2. Verifique que el archivo `netlify.toml` esté configurado correctamente:
```toml
[build]
  command = "bun run build"
  publish = "dist"

[dev]
  command = "bun run dev"
  port = 5173
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 2.2 Crear un nuevo sitio en Netlify

1. Vaya a [Netlify](https://netlify.com/) y cree una cuenta si aún no tiene una
2. Haga clic en "New site from Git"
3. Seleccione su proveedor de Git (GitHub, GitLab, Bitbucket)
4. Autorice a Netlify y seleccione su repositorio
5. Configure las opciones de despliegue:
   - Base directory: `apps/website` (si está en un monorepo)
   - Build command: `bun run build`
   - Publish directory: `dist`
6. Haga clic en "Deploy site"

### 2.3 Configurar variables de entorno en Netlify

1. Una vez creado el sitio, vaya a "Site settings" > "Environment variables"
2. Agregue las siguientes variables:
   - `VITE_SUPABASE_URL`: La URL de su proyecto de Supabase
   - `VITE_SUPABASE_ANON_KEY`: La clave anónima de su proyecto de Supabase
3. Guarde las variables y vuelva a desplegar el sitio (Deploys > Trigger deploy)

### 2.4 Configurar dominio personalizado (opcional)

1. Vaya a "Site settings" > "Domain management"
2. Haga clic en "Add custom domain"
3. Siga las instrucciones para configurar su dominio personalizado
4. Actualice la URL de redirección en la configuración de autenticación de Supabase si es necesario

## 3. Configuración Post-Despliegue

### 3.1 Crear el primer usuario administrador

1. Abra su aplicación desplegada en Netlify
2. Regístrese como un nuevo usuario utilizando la interfaz de la aplicación
3. Vaya al panel de Supabase > "Table Editor" > tabla "usuarios"
4. Encuentre su usuario y edite el campo "role" cambiándolo a "admin"
5. Ahora puede iniciar sesión como administrador

### 3.2 Verificar la integración

1. Inicie sesión en la aplicación
2. Cree algunas actividades y eventos de prueba
3. Verifique que los datos se almacenen correctamente en Supabase
4. Compruebe que los logs de actividad se estén registrando

## 4. Solución de Problemas Comunes

### 4.1 Problemas de autenticación

Si los usuarios no pueden iniciar sesión:
1. Verifique que las variables de entorno estén configuradas correctamente
2. Asegúrese de que las políticas RLS estén configuradas adecuadamente
3. Revise los logs de Netlify para detectar errores

### 4.2 Problemas de almacenamiento de datos

Si los datos no se guardan correctamente:
1. Verifique la estructura de las tablas en Supabase
2. Asegúrese de que las políticas RLS permitan las operaciones necesarias
3. Revise los errores de consola en el navegador

### 4.3 Problemas de despliegue

Si el despliegue falla:
1. Verifique los logs de compilación en Netlify
2. Asegúrese de que todas las dependencias estén correctamente instaladas
3. Verifique que la configuración de compilación sea correcta

## 5. Mantenimiento y Actualizaciones

### 5.1 Actualizar la aplicación

1. Realice cambios en su repositorio local
2. Pruebe los cambios localmente con `bun run dev`
3. Haga commit y push a su repositorio
4. Netlify desplegará automáticamente la nueva versión

### 5.2 Monitoreo

1. Utilice Netlify Analytics para monitorear el tráfico del sitio
2. Revise regularmente los logs en Supabase para detectar problemas
3. Configure notificaciones de estado en Netlify para ser alertado sobre problemas de despliegue

### 5.3 Copias de seguridad

1. Configure copias de seguridad automáticas de la base de datos en Supabase
2. Exporte regularmente los datos importantes para tener copias de seguridad adicionales

## 6. Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de Netlify](https://docs.netlify.com/)
- [Guía de React y Supabase](https://supabase.com/docs/guides/getting-started/tutorials/with-react)
- [Optimización de rendimiento en Netlify](https://www.netlify.com/blog/2020/07/13/how-to-optimize-your-site-with-netlify-analytics/)