import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  CalendarCheck, 
  CalendarDays, 
  ChevronRight, 
  ClipboardList, 
  LayoutDashboard, 
  Users,
  BarChart3,
  FileText,
  ShieldCheck,
  Target,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import RootLayout from '@/components/layout/RootLayout';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

// Objetivos Estratégicos
const objetivosEstrategicos = [
  {
    codigo: 'OE-1',
    descripcion: 'INCREMENTAR LAS ACCIONES QUE PROPICIAN LA PREVENCIÓN DEL DELITO Y LAS VIOLENCIAS',
    avance: 65,
    actividades: 18
  },
  {
    codigo: 'OE-2',
    descripcion: 'MEJORAR EL ACCESO DE LA CIUDADANÍA A LOS SERVICIOS',
    avance: 78,
    actividades: 12
  },
  {
    codigo: 'OE-3',
    descripcion: 'REDUCIR LA VICTIMIZACIÓN POR DELITOS DE ROBO Y HURTO EN ESPACIOS PÚBLICOS',
    avance: 55,
    actividades: 15
  },
  {
    codigo: 'OE-4',
    descripcion: 'REDUCIR LA INCIDENCIA DE DELITOS VIOLENTOS QUE AFECTAN LA POBLACIÓN',
    avance: 72,
    actividades: 14
  },
  {
    codigo: 'OE-5',
    descripcion: 'REDUCIR LOS DELITOS DE COMPLEJIDAD COMETIDOS POR BANDAS CRIMINALES',
    avance: 42,
    actividades: 8
  }
];

const proximosEventos = [
  { 
    id: 1, 
    nombre: 'Sesión Ordinaria CODISEC', 
    fecha: new Date(), 
    hora: '10:00 AM',
    tipo: 'HOY'
  },
  { 
    id: 2, 
    nombre: 'Reunión de Coordinación', 
    fecha: new Date(Date.now() + 86400000), // Tomorrow
    hora: '9:00 AM',
    tipo: 'Mañana'
  },
  { 
    id: 3, 
    nombre: 'Consulta Pública Vecinal', 
    fecha: new Date('2025-11-28'), 
    hora: '4:00 PM',
    tipo: 'Programado'
  }
];

const actividadesRecientes = [
  { 
    id: 1, 
    nombre: 'Patrullaje Integrado', 
    responsable: 'Comisaría Distrital',
    objetivo: 'OE-3',
    estado: 'En Progreso',
    avance: 45
  },
  { 
    id: 2, 
    nombre: 'Capacitación Juntas Vecinales', 
    responsable: 'Oficina de Participación',
    objetivo: 'OE-1',
    estado: 'Completado',
    avance: 100
  },
  { 
    id: 3, 
    nombre: 'Instalación Cámaras Seguridad', 
    responsable: 'Gerencia TI',
    objetivo: 'OE-2',
    estado: 'En Progreso',
    avance: 70
  },
  { 
    id: 4, 
    nombre: 'Sesión Ordinaria CODISEC', 
    responsable: 'Secretaría Técnica',
    objetivo: 'OE-2',
    estado: 'Completado',
    avance: 100
  }
];

export default function Dashboard() {
  const [avanceGeneral] = useState(68);
  const [trimestreActual] = useState('Trimestre III - 2025');

  const getProgressColor = (value: number) => {
    if (value >= 80) return 'bg-green-500';
    if (value >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getProgressColorClass = (value: number) => {
    if (value >= 80) return 'text-green-500';
    if (value >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard de Control</h1>
          <p className="text-muted-foreground">
            Bienvenido al panel de control de CODISEC TOTAL. Aquí está el resumen de actividades y avances.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-t-4 border-t-primary border-x-0 border-b-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Actividades Planificadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between">
                  <div className="text-3xl font-bold">67</div>
                  <div className="bg-primary/10 text-primary text-xs rounded-full px-2 py-0.5 font-medium">
                    {trimestreActual}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="border-t-4 border-t-primary border-x-0 border-b-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Eventos para este Mes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between">
                  <div className="text-3xl font-bold">3</div>
                  <div className="bg-primary/10 text-primary text-xs rounded-full px-2 py-0.5 font-medium">
                    Noviembre 2025
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="md:col-span-2"
          >
            <Card className="border-t-4 border-t-primary border-x-0 border-b-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Porcentaje de Avance General
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold">{avanceGeneral}%</div>
                    <div className="bg-primary/10 text-primary text-xs rounded-full px-2 py-0.5 font-medium">
                      {trimestreActual}
                    </div>
                  </div>
                  <Progress value={avanceGeneral} className={`h-2 ${getProgressColor(avanceGeneral)}`} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid gap-6 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">Avance por Objetivos Estratégicos</CardTitle>
                  <Target className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>
                  Progreso de implementación de los 5 objetivos estratégicos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {objetivosEstrategicos.map((objetivo) => (
                    <div key={objetivo.codigo} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-primary/5">
                            {objetivo.codigo}
                          </Badge>
                          <p className="font-medium">{objetivo.descripcion.substring(0, 50)}...</p>
                        </div>
                        <div className={`font-medium ${getProgressColorClass(objetivo.avance)}`}>
                          {objetivo.avance}%
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress 
                          value={objetivo.avance} 
                          className={`h-2 ${getProgressColor(objetivo.avance)}`}
                        />
                        <span className="text-xs text-muted-foreground">
                          {objetivo.actividades} act.
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4 pb-2">
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to="/consolidacion" className="flex items-center justify-center gap-1">
                    <BarChart3 className="h-4 w-4" />
                    Ver Consolidación Completa
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xl font-bold">Próximos Eventos</CardTitle>
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {proximosEventos.map((evento) => (
                    <div key={evento.id} className="flex items-start space-x-4">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        {evento.tipo === 'HOY' ? (
                          <CalendarCheck className="h-5 w-5 text-primary" />
                        ) : (
                          <CalendarDays className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium leading-none">
                          <span className="font-bold">{evento.tipo}: </span>
                          {evento.nombre}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {evento.hora}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/agenda" className="flex items-center justify-center gap-1">
                      Ver Agenda Completa
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="lg:col-span-1"
          >
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xl font-bold">Actividades Recientes</CardTitle>
                <ClipboardList className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {actividadesRecientes.map((actividad) => (
                    <div key={actividad.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{actividad.nombre}</p>
                          <Badge variant="outline" className="bg-primary/5">
                            {actividad.objetivo}
                          </Badge>
                        </div>
                        <div className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          actividad.estado === 'Completado' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : actividad.estado === 'En Progreso'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                          {actividad.estado}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {actividad.responsable}
                      </p>
                      <Progress 
                        value={actividad.avance} 
                        className={`h-1 ${getProgressColor(actividad.avance)}`} 
                      />
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/actividades" className="flex items-center justify-center gap-1">
                      Ver Todas las Actividades
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="lg:col-span-1"
          >
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xl font-bold">Acciones Rápidas</CardTitle>
                <ShieldCheck className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3" asChild>
                  <Link to="/actividades">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <ClipboardList className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Gestionar Actividades</span>
                      <span className="text-xs text-muted-foreground">Planificar y actualizar actividades</span>
                    </div>
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3" asChild>
                  <Link to="/consolidacion">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <TrendingUp className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Actualizar Avances</span>
                      <span className="text-xs text-muted-foreground">Registrar progreso y resultados</span>
                    </div>
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3" asChild>
                  <Link to="/agenda">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Programar Eventos</span>
                      <span className="text-xs text-muted-foreground">Agendar sesiones y reuniones</span>
                    </div>
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3" asChild>
                  <Link to="/admin/trimestres">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Administrar Trimestres</span>
                      <span className="text-xs text-muted-foreground">Configurar períodos de evaluación</span>
                    </div>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </RootLayout>
  );
}