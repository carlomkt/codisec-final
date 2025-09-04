# CODISEC TOTAL - Plataforma de Gestión

## Descripción
CODISEC TOTAL es una plataforma web para Comités Distritales de Seguridad Ciudadana que facilita la planificación, ejecución y monitoreo de actividades estratégicas y eventos. Proporciona herramientas para seguimiento de progreso y consolidación de resultados, mejorando la gestión de seguridad ciudadana según objetivos estratégicos y líneas de acción definidas.

## Configuración del Proyecto con Supabase y Netlify

### Requisitos Previos
- Cuenta en [Supabase](https://supabase.com/)
- Cuenta en [Netlify](https://www.netlify.com/)
- Node.js (v18 o superior) y Bun instalados en su equipo local

### Paso 1: Configurar Supabase

1. Cree una nueva cuenta en Supabase si aún no tiene una
2. Cree un nuevo proyecto desde el panel de Supabase
3. Anote la URL y la clave anónima (anon key) que se muestran en la sección "API" del proyecto
4. Cree las siguientes tablas en la base de datos:

#### Tabla `usuarios`
```sql
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL UNIQUE,
  nombre TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

#### Tabla `logs`
```sql
CREATE TABLE logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES usuarios(id),
  action TEXT NOT NULL,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);
```

#### Políticas de Seguridad RLS (Row Level Security)
Active RLS para ambas tablas y configure las políticas:

Para la tabla `usuarios`:
```sql
-- Permitir a los usuarios ver su propio perfil
CREATE POLICY "Users can view their own profile" 
  ON usuarios FOR SELECT 
  USING (auth.uid() = id);

-- Permitir a los administradores ver todos los perfiles
CREATE POLICY "Admins can view all profiles" 
  ON usuarios FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin'
  ));

-- Permitir a los administradores modificar todos los perfiles
CREATE POLICY "Admins can update all profiles" 
  ON usuarios FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin'
  ));
```

Para la tabla `logs`:
```sql
-- Permitir inserción de logs para usuarios autenticados
CREATE POLICY "Users can create logs" 
  ON logs FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Permitir a los administradores ver todos los logs
CREATE POLICY "Admins can view all logs" 
  ON logs FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM usuarios WHERE id = auth.uid() AND role = 'admin'
  ));
```

### Paso 2: Configurar el Proyecto Localmente

1. Clone el repositorio
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <DIRECTORIO_DEL_REPOSITORIO>/apps/website
   ```

2. Instale las dependencias
   ```bash
   bun install
   ```

3. Cree un archivo `.env` en la raíz del proyecto basado en el archivo `.env.example`
   ```bash
   cp .env.example .env
   ```

4. Edite el archivo `.env` con sus credenciales de Supabase
   ```
   VITE_SUPABASE_URL=https://su-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=su-clave-anonima
   ```

5. Ejecute el proyecto localmente
   ```bash
   bun run dev
   ```

### Paso 3: Desplegar en Netlify

1. Inicie sesión en Netlify y seleccione "Import from Git"
2. Conecte su cuenta de GitHub y seleccione el repositorio
3. Configure los ajustes de compilación:
   - Build command: `cd apps/website && bun run build`
   - Publish directory: `apps/website/dist`
4. Configure las variables de entorno en la sección "Environment variables":
   - Agregue `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los mismos valores que en su archivo `.env`
5. Haga clic en "Deploy site"
6. Una vez completado el despliegue, podrá acceder a su aplicación a través de la URL proporcionada por Netlify

### Paso 4: Configurar el Primer Usuario Administrador

1. Abra su aplicación desplegada en Netlify
2. Registre un nuevo usuario a través de la interfaz de la aplicación
3. Conéctese a la base de datos de Supabase (a través del editor SQL en el panel de Supabase)
4. Ejecute la siguiente consulta para convertir su usuario en administrador:
   ```sql
   UPDATE usuarios
   SET role = 'admin'
   WHERE email = 'su-correo@ejemplo.com';
   ```
5. Ahora puede iniciar sesión como administrador y crear más usuarios administradores a través de la interfaz de la aplicación

## Uso de la Aplicación

### Crear un Usuario Administrador
1. Inicie sesión como administrador
2. Vaya a "Administración > Usuarios"
3. Haga clic en "Nuevo Usuario"
4. Complete el formulario seleccionando el rol "Administrador"
5. El nuevo usuario recibirá un correo electrónico con instrucciones para establecer su contraseña

### Crear Usuarios Regulares
1. Inicie sesión como administrador
2. Vaya a "Administración > Usuarios"
3. Haga clic en "Nuevo Usuario"
4. Complete el formulario seleccionando el rol "Usuario"
5. El nuevo usuario recibirá un correo electrónico con instrucciones para establecer su contraseña

### Registrar Actividades
1. Inicie sesión
2. Vaya a "Actividades"
3. Haga clic en "Nueva Actividad"
4. Complete el formulario con todos los datos requeridos
5. Las actividades se mostrarán organizadas por trimestres

### Gestionar Eventos en la Agenda
1. Inicie sesión
2. Vaya a "Agenda"
3. Haga clic en "Añadir Evento" o seleccione una fecha en el calendario y añada un evento
4. Complete el formulario con todos los datos requeridos
5. Para cancelar o postergar un evento, haga clic en el evento y seleccione la opción correspondiente

## Contribución
Si desea contribuir a este proyecto, por favor siga estos pasos:
1. Haga un fork del repositorio
2. Cree una rama para su funcionalidad (`git checkout -b feature/nueva-funcionalidad`)
3. Haga commit de sus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Haga push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abra un Pull Request

## Soporte
Si necesita ayuda, por favor abra un issue en el repositorio o contacte al equipo de desarrollo.