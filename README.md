# CODISEC TOTAL - Plataforma de Gestión de Seguridad Ciudadana

CODISEC TOTAL es una plataforma web para Comités Distritales de Seguridad Ciudadana que facilita la planificación, ejecución y monitoreo de actividades estratégicas y eventos. Proporciona herramientas para seguimiento de progreso y consolidación de resultados, mejorando la gestión de seguridad ciudadana según objetivos estratégicos y líneas de acción definidas.

## 🚀 Puesta en Marcha

Para poner en funcionamiento la aplicación y comenzar a trabajar con ella, sigue estos pasos:

### 1. Instalar dependencias

```bash
# En la raíz del proyecto
bun install
```

### 2. Iniciar la aplicación

```bash
# Dar permisos de ejecución al script de inicio (si es necesario)
chmod +x start.sh

# Ejecutar el script de inicio
./start.sh

# Alternativamente, puedes iniciar la aplicación directamente
bun run dev:website
```

La aplicación estará disponible en `http://localhost:5173` o en la URL proporcionada por el servidor de desarrollo.

## 📋 Funcionalidades Principales

- **Dashboard**: Vista general con métricas y resúmenes de actividades por objetivos estratégicos
- **Actividades**: Gestión de actividades estratégicas con objetivos, líneas de acción, responsables, metas y medios de verificación
- **Agenda**: Calendario y gestión de eventos categorizado (preventivos/CODISEC) con visualización de 3 meses
- **Consolidación**: Seguimiento y consolidación de avances trimestrales por objetivos y líneas de acción
- **Administración**: Gestión de responsables, distritos y trimestres

## 🏗️ Estructura del Proyecto

```
apps/website/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── layout/      # Componentes de estructura (Header, Footer, Sidebar)
│   │   ├── sections/    # Secciones para la landing page
│   │   └── ui/          # Componentes de interfaz de usuario
│   ├── pages/           # Páginas de la aplicación
│   │   └── admin/       # Páginas de administración
│   ├── hooks/           # Hooks personalizados
│   ├── lib/             # Utilidades
│   ├── assets/          # Recursos estáticos
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Punto de entrada
├── public/              # Archivos públicos
├── package.json         # Dependencias
└── vite.config.ts       # Configuración de Vite
```

## 🔧 Tecnologías Utilizadas

- **Frontend**: React 18, TypeScript, Vite
- **Estilos**: Tailwind CSS
- **Componentes**: Radix UI
- **Rutas**: React Router DOM 7
- **Estado**: React Query (TanStack Query)
- **Formularios**: React Hook Form + Zod
- **Iconos**: Lucide React
- **Gestor de paquetes**: Bun

## 🤝 Contribución

1. Clona el repositorio
2. Crea una rama para tu funcionalidad (`git checkout -b feature/nueva-funcionalidad`)
3. Realiza tus cambios
4. Haz commit de tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
5. Haz push a la rama (`git push origin feature/nueva-funcionalidad`)
6. Abre un Pull Request

---

**¡Feliz desarrollo! 🎉**