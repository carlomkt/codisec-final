# Guía para la Grabación de Actividades en CODISEC TOTAL

## Introducción

CODISEC TOTAL incluye una funcionalidad de registro automático de actividades (logs) para mantener un historial completo de todas las acciones realizadas en la plataforma. Esto es especialmente útil para auditoría, seguimiento y cumplimiento normativo.

## Cómo Funciona el Sistema de Grabación

Cuando la aplicación se conecta a Supabase, todas las acciones importantes realizadas por los usuarios se registran automáticamente en la tabla `logs` de la base de datos. Estas acciones incluyen:

1. Inicios de sesión y cierres de sesión
2. Creación, modificación y eliminación de actividades estratégicas
3. Creación, modificación, cancelación y postergación de eventos
4. Cambios en la configuración del sistema
5. Gestión de usuarios (creación, modificación de roles, etc.)

## Visualización de Logs (Solo Administradores)

Los administradores pueden acceder a los logs de actividad a través del panel de Supabase:

1. Inicie sesión en [Supabase](https://app.supabase.com)
2. Seleccione su proyecto de CODISEC TOTAL
3. Vaya a la sección "Table Editor"
4. Seleccione la tabla `logs`
5. Aquí podrá ver todas las actividades registradas, incluyendo:
   - ID del usuario
   - Tipo de acción
   - Detalles de la acción (en formato JSON)
   - Fecha y hora de la acción

## Configuración Adicional para Grabación Extendida

Si necesita una grabación más detallada de las actividades, puede seguir estos pasos:

### 1. Ampliar la tabla de logs

Conecte a su base de datos Supabase y ejecute la siguiente consulta SQL para añadir campos adicionales a la tabla de logs:

```sql
ALTER TABLE logs
ADD COLUMN ip_address TEXT,
ADD COLUMN user_agent TEXT,
ADD COLUMN session_id UUID;
```

### 2. Modificar el archivo de configuración

Edite el archivo `/src/lib/supabase.ts` para incluir la recopilación de información adicional:

```typescript
// Añada esta función al archivo supabase.ts

export const logUserActivityExtended = async (action: string, details: object) => {
  const user = await getCurrentUser();
  if (!user) return;
  
  // Obtener información de la sesión
  const { data: sessionData } = await supabase.auth.getSession();
  
  return await supabase
    .from('logs')
    .insert({
      user_id: user.id,
      action,
      details,
      created_at: new Date().toISOString(),
      session_id: sessionData?.session?.id || null,
      // Nota: IP y User-Agent deben ser recopilados en el frontend
      // ya que Supabase no proporciona esta información directamente
    });
};
```

## Exportación de Logs para Análisis

Los administradores pueden exportar los logs para análisis detallado:

1. En el panel de Supabase, vaya a la tabla `logs`
2. Utilice los filtros para seleccionar el rango de fechas deseado
3. Haga clic en "Export" y seleccione el formato deseado (CSV, JSON)
4. El archivo descargado puede ser analizado con herramientas como Excel, Google Sheets o software especializado de análisis de logs

## Consideraciones de Privacidad y Seguridad

- Todos los logs se almacenan de forma segura en Supabase
- Solo los usuarios con rol de administrador pueden acceder a los logs
- Los logs no incluyen información sensible como contraseñas
- Se recomienda establecer políticas de retención de logs según las normativas aplicables

## Uso de los Logs para Mejora Continua

Los logs pueden ser utilizados para:

1. Identificar patrones de uso de la aplicación
2. Detectar posibles problemas o errores
3. Verificar el cumplimiento de procedimientos
4. Analizar la adopción de nuevas funcionalidades
5. Optimizar flujos de trabajo basados en datos reales de uso

Para cualquier consulta adicional sobre la funcionalidad de grabación de actividades, por favor contacte al equipo de soporte.