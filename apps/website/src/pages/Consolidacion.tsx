import { useState } from 'react';
import { ArrowUpDown, FileText, Info, Save, Calendar, Filter, Download, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectGroup,
  SelectItem, 
  SelectLabel,
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Link } from 'react-router-dom';

// Objetivos Estratégicos
const objetivosEstrategicos = [
  {
    codigo: 'OE-1',
    descripcion: 'INCREMENTAR LAS ACCIONES QUE PROPICIAN LA PREVENCIÓN DEL DELITO Y LAS VIOLENCIAS COMETIDOS POR LOS ADOLESCENTES Y JÓVENES QUE AFECTAN A LA POBLACIÓN',
    lineasAccion: [
      { codigo: 'LA-1', descripcion: 'PREVENCIÓN SOCIAL DEL DELITO Y LAS VIOLENCIAS' },
      { codigo: 'LA-2', descripcion: 'PREVENCIÓN COMUNITARIA DEL DELITO Y LAS VIOLENCIAS' },
      { codigo: 'LA-3', descripcion: 'REINSERCIÓN SOCIAL' }
    ]
  },
  {
    codigo: 'OE-2',
    descripcion: 'MEJORAR EL ACCESO DE LA CIUDADANÍA A LOS SERVICIOS',
    lineasAccion: [
      { codigo: 'LA-4', descripcion: 'GESTIÓN DEL COMITÉ DISTRITAL DE SEGURIDAD CIUDADANA' },
      { codigo: 'LA-5', descripcion: 'SERVICIO DEL SERENAZGO MUNICIPAL' },
      { codigo: 'LA-6', descripcion: 'USO DE TECNOLOGÍAS DE LA INFORMACIÓN Y LA COMUNICACIÓN' },
      { codigo: 'LA-7', descripcion: 'GESTIÓN DE LA INFORMACIÓN PARA LA SEGURIDAD CIUDADANA' }
    ]
  },
  {
    codigo: 'OE-3',
    descripcion: 'REDUCIR LA VICTIMIZACIÓN POR DELITOS DE ROBO Y HURTO EN ESPACIOS PÚBLICOS',
    lineasAccion: [
      { codigo: 'LA-8', descripcion: 'PATRULLAJE' },
      { codigo: 'LA-9', descripcion: 'ESPACIOS PÚBLICOS SEGUROS' },
      { codigo: 'LA-10', descripcion: 'INTERVENCIÓN EN MERCADOS ILÍCITOS' }
    ]
  },
  {
    codigo: 'OE-4',
    descripcion: 'REDUCIR LA INCIDENCIA DE DELITOS VIOLENTOS QUE AFECTAN LA POBLACIÓN',
    lineasAccion: [
      { codigo: 'LA-11', descripcion: 'PREVENCIÓN, INVESTIGACIÓN, ATENCIÓN Y PROTECCIÓN A LAS VÍCTIMAS DE VIOLENCIA CONTRA LAS MUJERES Y LOS INTEGRANTES DEL GRUPO FAMILIAR' },
      { codigo: 'LA-12', descripcion: 'PERSECUCIÓN Y SANCIÓN DE IMPUTADOS POR VIOLENCIA CONTRA LAS MUJERES Y LOS INTEGRANTES DEL GRUPO FAMILIAR' },
      { codigo: 'LA-13', descripcion: 'PROMOCIÓN DE LA SALUD MENTAL' },
      { codigo: 'LA-14', descripcion: 'PERSECUCIÓN Y SANCIÓN DE IMPUTADOS POR HOMICIDIOS' },
      { codigo: 'LA-15', descripcion: 'CONTROL DE ARMAS' }
    ]
  },
  {
    codigo: 'OE-5',
    descripcion: 'REDUCIR LOS DELITOS DE COMPLEJIDAD COMETIDOS POR BANDAS CRIMINALES QUE VICTIMIZA A LA POBLACIÓN',
    lineasAccion: [
      { codigo: 'LA-16', descripcion: 'OPERATIVOS PARA DESARTICULAR BANDAS CRIMINALES' },
      { codigo: 'LA-17', descripcion: 'PREVENCIÓN DE DELITOS INFORMÁTICOS' }
    ]
  }
];

// Datos de trimestres
const trimestres = [
  { id: 1, nombre: 'Trimestre I - 2025', fechaInicio: new Date(2025, 0, 1), fechaFin: new Date(2025, 2, 31), estado: 'Completado', avance: 92 },
  { id: 2, nombre: 'Trimestre II - 2025', fechaInicio: new Date(2025, 3, 1), fechaFin: new Date(2025, 5, 30), estado: 'Completado', avance: 85 },
  { id: 3, nombre: 'Trimestre III - 2025', fechaInicio: new Date(2025, 6, 1), fechaFin: new Date(2025, 8, 30), estado: 'En Curso', avance: 68 },
  { id: 4, nombre: 'Trimestre IV - 2025', fechaInicio: new Date(2025, 9, 1), fechaFin: new Date(2025, 11, 31), estado: 'Pendiente', avance: 0 },
];

// Mock data for actividades
const actividadesIniciales = [
  { 
    id: 1, 
    nombre: 'Patrullaje Integrado Sector Norte', 
    objetivo: 'OE-3',
    lineaAccion: 'LA-8',
    actividadEstrategica: 'AE-8',
    responsable: 'Comisaría Distrital',
    unidadMedida: 'Patrullajes',
    metaProgramada: 24,
    metaEjecutada: 18,
    trimestre: 3,
    medioVerificacion: 'https://drive.google.com/file/d/1ABCxyz123/view',
    avance: 75,
    estado: 'En Progreso'
  },
  { 
    id: 2, 
    nombre: 'Capacitación Juntas Vecinales', 
    objetivo: 'OE-1',
    lineaAccion: 'LA-2',
    actividadEstrategica: 'AE-2',
    responsable: 'Oficina de Participación',
    unidadMedida: 'Talleres',
    metaProgramada: 12,
    metaEjecutada: 8,
    trimestre: 3,
    medioVerificacion: 'https://drive.google.com/file/d/1DEFghi456/view',
    avance: 67,
    estado: 'En Progreso'
  },
  { 
    id: 3, 
    nombre: 'Instalación Cámaras de Seguridad', 
    objetivo: 'OE-2',
    lineaAccion: 'LA-6',
    actividadEstrategica: 'AE-6',
    responsable: 'Gerencia TI',
    unidadMedida: 'Equipos',
    metaProgramada: 18,
    metaEjecutada: 18,
    trimestre: 3,
    medioVerificacion: 'https://drive.google.com/file/d/1XYZabc789/view',
    avance: 100,
    estado: 'Completada'
  },
  { 
    id: 4, 
    nombre: 'Operativo Conjunto con Fiscalía', 
    objetivo: 'OE-4',
    lineaAccion: 'LA-14',
    actividadEstrategica: 'AE-14',
    responsable: 'Comisaría Distrital',
    unidadMedida: 'Operativos',
    metaProgramada: 6,
    metaEjecutada: 4,
    trimestre: 3,
    medioVerificacion: 'https://drive.google.com/file/d/1JKLmno012/view',
    avance: 67,
    estado: 'En Progreso'
  },
  { 
    id: 5, 
    nombre: 'Charlas Prevención en Colegios', 
    objetivo: 'OE-1',
    lineaAccion: 'LA-1',
    actividadEstrategica: 'AE-1',
    responsable: 'Gerencia de Educación',
    unidadMedida: 'Charlas',
    metaProgramada: 20,
    metaEjecutada: 12,
    trimestre: 3,
    medioVerificacion: '',
    avance: 60,
    estado: 'En Progreso'
  },
  { 
    id: 6, 
    nombre: 'Campaña de Salud Mental', 
    objetivo: 'OE-4',
    lineaAccion: 'LA-13',
    actividadEstrategica: 'AE-13',
    responsable: 'Centro de Salud Mental',
    unidadMedida: 'Campañas',
    metaProgramada: 4,
    metaEjecutada: 1,
    trimestre: 3,
    medioVerificacion: '',
    avance: 25,
    estado: 'En Progreso'
  },
  { 
    id: 7, 
    nombre: 'Sesiones CODISEC', 
    objetivo: 'OE-2',
    lineaAccion: 'LA-4',
    actividadEstrategica: 'AE-4',
    responsable: 'Secretaría Técnica',
    unidadMedida: 'Sesiones',
    metaProgramada: 3,
    metaEjecutada: 3,
    trimestre: 3,
    medioVerificacion: 'https://drive.google.com/file/d/1PQRstu345/view',
    avance: 100,
    estado: 'Completada'
  },
];

// Agrupamiento de actividades por objetivo
const getActividadesPorObjetivo = (actividades) => {
  const agrupadas = {};
  
  objetivosEstrategicos.forEach(objetivo => {
    agrupadas[objetivo.codigo] = {
      codigo: objetivo.codigo,
      descripcion: objetivo.descripcion,
      actividades: actividades.filter(act => act.objetivo === objetivo.codigo),
      lineasAccion: {}
    };
    
    objetivo.lineasAccion.forEach(linea => {
      agrupadas[objetivo.codigo].lineasAccion[linea.codigo] = {
        codigo: linea.codigo,
        descripcion: linea.descripcion,
        actividades: actividades.filter(act => act.objetivo === objetivo.codigo && act.lineaAccion === linea.codigo)
      };
    });
  });
  
  return agrupadas;
};

export default function Consolidacion() {
  const [selectedTrimestre, setSelectedTrimestre] = useState('3');
  // Usar datos iniciales y agregar algunos datos para demostración
  const [actividades, setActividades] = useState([
    ...actividadesIniciales,
    { 
      id: 8, 
      nombre: 'Operativo Fiscalización Nocturna', 
      objetivo: 'OE-3',
      lineaAccion: 'LA-8',
      actividadEstrategica: 'AE-8',
      responsable: 'Subgerencia de Fiscalización',
      unidadMedida: 'Operativos',
      metaProgramada: 12,
      metaEjecutada: 8,
      trimestre: 3,
      medioVerificacion: '',
      avance: 67,
      estado: 'En Progreso'
    },
    { 
      id: 9, 
      nombre: 'Taller Prevención Violencia Familiar', 
      objetivo: 'OE-4',
      lineaAccion: 'LA-11',
      actividadEstrategica: 'AE-11',
      responsable: 'Centro de Salud Mental',
      unidadMedida: 'Talleres',
      metaProgramada: 10,
      metaEjecutada: 10,
      trimestre: 3,
      medioVerificacion: 'https://drive.google.com/file/d/1XYZabc789/view',
      avance: 100,
      estado: 'Completada'
    },
    { 
      id: 10, 
      nombre: 'Implementación Sistema de Alerta', 
      objetivo: 'OE-2',
      lineaAccion: 'LA-7',
      actividadEstrategica: 'AE-7',
      responsable: 'Gerencia TI',
      unidadMedida: 'Sistemas',
      metaProgramada: 1,
      metaEjecutada: 0,
      trimestre: 3,
      medioVerificacion: '',
      avance: 0,
      estado: 'Planificada'
    }
  ]);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [isTrimestreDialogOpen, setIsTrimestreDialogOpen] = useState(false);
  const [filtroObjetivo, setFiltroObjetivo] = useState('todos');
  const [filtroLineaAccion, setFiltroLineaAccion] = useState('todos');
  const [lineasAccionDisponibles, setLineasAccionDisponibles] = useState<any[]>([]);
  
  const actividadesPorObjetivo = getActividadesPorObjetivo(actividades);

  const handleEjecutadoChange = (id: number, value: string) => {
    const parsedValue = parseInt(value) || 0;
    const updatedActividades = actividades.map(actividad => {
      if (actividad.id === id) {
        const avance = Math.min(Math.round((parsedValue / actividad.metaProgramada) * 100), 100);
        let estado = 'Planificada';
        if (parsedValue > 0) {
          estado = avance >= 100 ? 'Completada' : 'En Progreso';
        }
        
        return {
          ...actividad,
          metaEjecutada: parsedValue,
          avance,
          estado
        };
      }
      return actividad;
    });
    setActividades(updatedActividades);
  };

  const handleSaveProgress = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Avance guardado exitosamente');
    }, 800);
  };

  const handleChangeTrimestre = (trimestre: string) => {
    setSelectedTrimestre(trimestre);
    setIsTrimestreDialogOpen(false);
    toast.success(`Trimestre ${trimestre} seleccionado`);
  };

  const handleFiltroObjetivoChange = (value: string) => {
    setFiltroObjetivo(value);
    if (value !== 'todos') {
      const objetivo = objetivosEstrategicos.find(obj => obj.codigo === value);
      if (objetivo) {
        setLineasAccionDisponibles(objetivo.lineasAccion);
      }
    } else {
      setLineasAccionDisponibles([]);
      setFiltroLineaAccion('todos');
    }
  };

  const handleFiltroLineaAccionChange = (value: string) => {
    setFiltroLineaAccion(value);
  };

  const calculateTotalProgress = () => {
    if (actividades.length === 0) return 0;
    
    const totalAvance = actividades.reduce((sum, actividad) => sum + actividad.avance, 0);
    return Math.round(totalAvance / actividades.length);
  };

  const calculateObjectiveProgress = (objetivoCodigo: string) => {
    const actividadesObjetivo = actividades.filter(act => act.objetivo === objetivoCodigo);
    if (actividadesObjetivo.length === 0) return 0;
    
    const totalAvance = actividadesObjetivo.reduce((sum, actividad) => sum + actividad.avance, 0);
    return Math.round(totalAvance / actividadesObjetivo.length);
  };

  const totalProgress = calculateTotalProgress();
  const trimestreActual = trimestres.find(t => t.id.toString() === selectedTrimestre);
  
  const filteredActividades = actividades.filter(actividad => {
    // Filtrar por objetivo
    const matchesObjetivo = filtroObjetivo === 'todos' || actividad.objetivo === filtroObjetivo;
    
    // Filtrar por línea de acción
    const matchesLineaAccion = filtroLineaAccion === 'todos' || actividad.lineaAccion === filtroLineaAccion;
    
    return matchesObjetivo && matchesLineaAccion;
  });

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

  const getObjetivoDescripcion = (codigo: string) => {
    const objetivo = objetivosEstrategicos.find(obj => obj.codigo === codigo);
    return objetivo ? objetivo.descripcion : '';
  };

  const getLineaAccionDescripcion = (codigo: string) => {
    for (const objetivo of objetivosEstrategicos) {
      const lineaAccion = objetivo.lineasAccion.find(linea => linea.codigo === codigo);
      if (lineaAccion) return lineaAccion.descripcion;
    }
    return '';
  };

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'Completada':
        return <Badge className="bg-green-500 hover:bg-green-600">Completada</Badge>;
      case 'En Progreso':
        return <Badge className="bg-blue-500 hover:bg-blue-600">En Progreso</Badge>;
      case 'Planificada':
        return <Badge variant="outline">Planificada</Badge>;
      default:
        return <Badge variant="outline">{estado}</Badge>;
    }
  };

  const getTrimestreNombre = (id: number | string) => {
    const trimestre = trimestres.find(t => t.id.toString() === id.toString());
    return trimestre ? trimestre.nombre : `Trimestre ${id}`;
  };

  const getTrimestreEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'Completado':
        return (
          <div className="flex items-center gap-1.5 text-green-500 font-medium">
            <CheckCircle2 className="h-4 w-4" />
            <span>Completado</span>
          </div>
        );
      case 'En Curso':
        return (
          <div className="flex items-center gap-1.5 text-blue-500 font-medium">
            <Clock className="h-4 w-4" />
            <span>En Curso</span>
          </div>
        );
      case 'Pendiente':
        return (
          <div className="flex items-center gap-1.5 text-muted-foreground font-medium">
            <AlertCircle className="h-4 w-4" />
            <span>Pendiente</span>
          </div>
        );
      default:
        return <span>{estado}</span>;
    }
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Consolidación de Avances Trimestrales</h1>
          <p className="text-muted-foreground">
            Registre y consolide el avance de las actividades planificadas para cada trimestre.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <Card className="md:w-2/3">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle>Trimestre Seleccionado</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsTrimestreDialogOpen(true)}
                  className="gap-1"
                >
                  <Calendar className="h-4 w-4" />
                  Cambiar
                </Button>
              </div>
              <CardDescription>
                Período trimestral actual para registro y seguimiento de avances.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{getTrimestreNombre(selectedTrimestre)}</h3>
                  {trimestreActual && (
                    <p className="text-sm text-muted-foreground">
                      {trimestreActual.fechaInicio.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })} - {trimestreActual.fechaFin.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  )}
                </div>
                {trimestreActual && getTrimestreEstadoBadge(trimestreActual.estado)}
              </div>
            </CardContent>
          </Card>

          <Card className="md:w-1/3 bg-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Avance General
              </CardTitle>
              <CardDescription>
                Porcentaje de cumplimiento promedio de todas las actividades.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-32 mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-3xl font-bold">{totalProgress}%</div>
                  </div>
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      className="text-muted stroke-current"
                      strokeWidth="10"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                    ></circle>
                    <circle
                      className={`stroke-current ${getProgressColorClass(totalProgress)}`}
                      strokeWidth="10"
                      strokeLinecap="round"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      strokeDasharray={`${totalProgress * 2.51} 251`}
                    ></circle>
                  </svg>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  {getTrimestreNombre(selectedTrimestre)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="general">Vista General</TabsTrigger>
            <TabsTrigger value="objetivos">Por Objetivos</TabsTrigger>
            <TabsTrigger value="detalle">Detalle de Actividades</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-0">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {objetivosEstrategicos.map((objetivo) => {
                const progress = calculateObjectiveProgress(objetivo.codigo);
                return (
                  <Card key={objetivo.codigo} className="overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-primary/5">
                            {objetivo.codigo}
                          </Badge>
                          <span className="truncate">{objetivo.descripcion.substring(0, 40)}...</span>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Avance:</span>
                          <span className={`font-bold ${getProgressColorClass(progress)}`}>{progress}%</span>
                        </div>
                        <Progress 
                          value={progress} 
                          className={`h-2 ${getProgressColor(progress)}`}
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {actividadesPorObjetivo[objetivo.codigo]?.actividades.length || 0} actividades
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="objetivos" className="mt-0">
            <div className="space-y-6">
              {Object.values(actividadesPorObjetivo).map((objetivoData: any) => (
                <Card key={objetivoData.codigo} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-primary/10">
                          {objetivoData.codigo}
                        </Badge>
                        {objetivoData.descripcion}
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {objetivoData.actividades.length} actividades asociadas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.values(objetivoData.lineasAccion).map((lineaData: any) => {
                        if (lineaData.actividades.length === 0) return null;
                        
                        const lineaProgress = lineaData.actividades.length > 0 
                          ? Math.round(lineaData.actividades.reduce((sum, act) => sum + act.avance, 0) / lineaData.actividades.length) 
                          : 0;
                          
                        return (
                          <div key={lineaData.codigo} className="border rounded-md p-4">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">
                                  <span className="text-muted-foreground">{lineaData.codigo}:</span> {lineaData.descripcion}
                                </h4>
                                <span className={`font-bold ${getProgressColorClass(lineaProgress)}`}>{lineaProgress}%</span>
                              </div>
                              <Progress 
                                value={lineaProgress} 
                                className={`h-1.5 ${getProgressColor(lineaProgress)}`}
                              />
                              <p className="text-xs text-muted-foreground mt-1">
                                {lineaData.actividades.length} actividades
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="detalle" className="mt-0">
          <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-2/3">
              <Select value={filtroObjetivo} onValueChange={handleFiltroObjetivoChange}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>Filtrar por Objetivo</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Objetivos</SelectLabel>
                    <SelectItem value="todos">Todos los objetivos</SelectItem>
                    {objetivosEstrategicos.map((objetivo) => (
                      <SelectItem key={objetivo.codigo} value={objetivo.codigo}>
                        {objetivo.codigo}: {objetivo.descripcion.substring(0, 30)}...
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              
              <Select value={filtroLineaAccion} onValueChange={handleFiltroLineaAccionChange} disabled={filtroObjetivo === 'todos'}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>Filtrar por Línea de Acción</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Líneas de Acción</SelectLabel>
                    <SelectItem value="todos">Todas las líneas</SelectItem>
                    {lineasAccionDisponibles.map((linea) => (
                      <SelectItem key={linea.codigo} value={linea.codigo}>
                        {linea.codigo}: {linea.descripcion.substring(0, 30)}...
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              onClick={handleSaveProgress} 
              disabled={isSaving} 
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {isSaving ? 'Guardando...' : 'Guardar Progreso'}
            </Button>
          </div>

          <div className="border rounded-lg">
            <div className="p-4 bg-muted/50 border-b flex justify-between items-center">
              <h2 className="text-lg font-semibold">Registro de Avances</h2>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-1"
                asChild
              >
                <Link to="/actividades">
                  <FileText className="h-4 w-4" />
                  Ver Actividades
                </Link>
              </Button>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[200px]">Actividad</TableHead>
                    <TableHead>Objetivo / Línea</TableHead>
                    <TableHead>Unidad de Medida</TableHead>
                    <TableHead className="text-center">Meta Programada</TableHead>
                    <TableHead className="text-center">Meta Ejecutada</TableHead>
                    <TableHead className="text-center">Estado</TableHead>
                    <TableHead className="text-center">Avance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredActividades.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No se encontraron actividades
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredActividades.map((actividad) => (
                      <TableRow key={actividad.id}>
                        <TableCell>
                          <div className="font-medium">{actividad.nombre}</div>
                          <div className="text-xs text-muted-foreground">{actividad.responsable}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <Badge variant="outline" className="w-fit">
                              {actividad.objetivo}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {actividad.lineaAccion}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{actividad.unidadMedida}</TableCell>
                        <TableCell className="text-center">{actividad.metaProgramada}</TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            className="w-20 text-center mx-auto"
                            value={actividad.metaEjecutada}
                            onChange={(e) => handleEjecutadoChange(actividad.id, e.target.value)}
                            min="0"
                            max={actividad.metaProgramada}
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          {getEstadoBadge(actividad.estado)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={actividad.avance} 
                              className={`h-2 ${getProgressColor(actividad.avance)}`}
                            />
                            <span className="text-sm font-medium w-9">{actividad.avance}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <div className="p-4 bg-muted/50 border-t flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Total: {filteredActividades.length} actividades
              </div>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Download className="h-4 w-4" />
                      Exportar Reporte
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Exporta un reporte detallado del avance trimestral</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button 
              onClick={handleSaveProgress} 
              disabled={isSaving} 
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {isSaving ? 'Guardando...' : 'Guardar Progreso'}
            </Button>
          </div>
        </TabsContent>
        </Tabs>

        {/* Dialog para seleccionar trimestre */}
        <Dialog open={isTrimestreDialogOpen} onOpenChange={setIsTrimestreDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Seleccionar Trimestre</DialogTitle>
              <DialogDescription>
                Elija el trimestre para visualizar y gestionar actividades.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-4 py-4">
              {trimestres.map((trimestre) => (
                <Button
                  key={trimestre.id}
                  variant={selectedTrimestre === trimestre.id.toString() ? "default" : "outline"}
                  className="justify-start h-auto py-3 px-4"
                  onClick={() => handleChangeTrimestre(trimestre.id.toString())}
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5" />
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{trimestre.nombre}</span>
                      <span className="text-xs text-muted-foreground">
                        {trimestre.fechaInicio.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })} - {trimestre.fechaFin.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
                      </span>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsTrimestreDialogOpen(false)}>
                Cancelar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}