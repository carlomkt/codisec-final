import { useState } from 'react';
import { PlusCircle, Search, Filter, ArrowUpDown, MoreHorizontal, Trash2, Edit, Eye, FileText, Link as LinkIcon, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

// Actividades estratégicas
const [actividadesEstrategicas, setActividadesEstrategicas] = useState([
  { id: 1, codigo: 'AE-1', descripcion: 'Programa de prevención en colegios', lineaAccion: 'LA-1', activo: true },
  { id: 2, codigo: 'AE-2', descripcion: 'Formación de líderes comunitarios', lineaAccion: 'LA-2', activo: true },
  { id: 3, codigo: 'AE-3', descripcion: 'Talleres de reinserción juvenil', lineaAccion: 'LA-3', activo: true },
  { id: 4, codigo: 'AE-4', descripcion: 'Sesiones del comité distrital', lineaAccion: 'LA-4', activo: true },
  { id: 5, codigo: 'AE-5', descripcion: 'Patrullaje integrado', lineaAccion: 'LA-5', activo: true },
  { id: 6, codigo: 'AE-6', descripcion: 'Implementación de cámaras de videovigilancia', lineaAccion: 'LA-6', activo: true },
  { id: 7, codigo: 'AE-7', descripcion: 'Sistema integrado de información', lineaAccion: 'LA-7', activo: true },
  { id: 8, codigo: 'AE-8', descripcion: 'Patrullaje por sectores', lineaAccion: 'LA-8', activo: true },
  { id: 9, codigo: 'AE-9', descripcion: 'Recuperación de espacios públicos', lineaAccion: 'LA-9', activo: true },
  { id: 10, codigo: 'AE-10', descripcion: 'Operativos en mercados', lineaAccion: 'LA-10', activo: true },
  { id: 11, codigo: 'AE-11', descripcion: 'Capacitación en atención a víctimas', lineaAccion: 'LA-11', activo: true },
  { id: 12, codigo: 'AE-12', descripcion: 'Seguimiento a procesos judiciales', lineaAccion: 'LA-12', activo: true },
  { id: 13, codigo: 'AE-13', descripcion: 'Campañas de salud mental', lineaAccion: 'LA-13', activo: true },
  { id: 14, codigo: 'AE-14', descripcion: 'Operativos conjuntos con PNP', lineaAccion: 'LA-14', activo: true },
  { id: 15, codigo: 'AE-15', descripcion: 'Control y fiscalización de armas', lineaAccion: 'LA-15', activo: true },
  { id: 16, codigo: 'AE-16', descripcion: 'Operativos contra bandas criminales', lineaAccion: 'LA-16', activo: true },
  { id: 17, codigo: 'AE-17', descripcion: 'Capacitación en seguridad informática', lineaAccion: 'LA-17', activo: true },
  { id: 18, codigo: 'AE-18', descripcion: 'OTRA', lineaAccion: 'LA-1', activo: true },
  { id: 19, codigo: 'AE-19', descripcion: 'OTRA', lineaAccion: 'LA-2', activo: true },
  { id: 20, codigo: 'AE-20', descripcion: 'OTRA', lineaAccion: 'LA-3', activo: true },
  { id: 21, codigo: 'AE-21', descripcion: 'OTRA', lineaAccion: 'LA-4', activo: true },
  { id: 22, codigo: 'AE-22', descripcion: 'OTRA', lineaAccion: 'LA-5', activo: true },
  { id: 23, codigo: 'AE-23', descripcion: 'OTRA', lineaAccion: 'LA-6', activo: true },
  { id: 24, codigo: 'AE-24', descripcion: 'OTRA', lineaAccion: 'LA-7', activo: true },
  { id: 25, codigo: 'AE-25', descripcion: 'OTRA', lineaAccion: 'LA-8', activo: true },
  { id: 26, codigo: 'AE-26', descripcion: 'OTRA', lineaAccion: 'LA-9', activo: true },
  { id: 27, codigo: 'AE-27', descripcion: 'OTRA', lineaAccion: 'LA-10', activo: true },
  { id: 28, codigo: 'AE-28', descripcion: 'OTRA', lineaAccion: 'LA-11', activo: true },
  { id: 29, codigo: 'AE-29', descripcion: 'OTRA', lineaAccion: 'LA-12', activo: true },
  { id: 30, codigo: 'AE-30', descripcion: 'OTRA', lineaAccion: 'LA-13', activo: true },
  { id: 31, codigo: 'AE-31', descripcion: 'OTRA', lineaAccion: 'LA-14', activo: true },
  { id: 32, codigo: 'AE-32', descripcion: 'OTRA', lineaAccion: 'LA-15', activo: true },
  { id: 33, codigo: 'AE-33', descripcion: 'OTRA', lineaAccion: 'LA-16', activo: true },
  { id: 34, codigo: 'AE-34', descripcion: 'OTRA', lineaAccion: 'LA-17', activo: true }
]);

// Lista de aliados estratégicos
const listaAliados = [
  'CEM',
  'CENTRO CULTURAL UNM SAN MARCOS',
  'CODISEC',
  'COMISARIA',
  'DEFENSORIA DEL PUEBLO',
  'DESARROLLO ECONOMICO',
  'DESARROLLO HUMANO',
  'DEVIDA',
  'DIRECCION DE FAMILIA DE LA PNP',
  'DIRECCION DE TRATA DE PERSONAS',
  'DIRECCIÓN DE TRÁNSITO PNP',
  'DIRANDRO',
  'DIRCOTE',
  'DIRIS LIMA SUR',
  'DIRSECIU PNP',
  'EDUCACIÓN, CULTURA Y DEPORTE',
  'FAP',
  'FISCALÍA DE FAMILIA',
  'GRD',
  'HALCONES PNP',
  'HOMBRES POR LA IGUALDAD',
  'MARINA',
  'MIGRACIONES',
  'MINISTERIO DE TRABAJO',
  'MUNICIPALIDAD DE LIMA',
  'SALUD Y PROGRAMAS SOCIALES',
  'SERENAZGO',
  'SUBPREFECTURA',
  'SUCAMEC',
  'SUTRAN',
  'UNIDAD CANINA',
  'BARRIO SEGURO',
  'UGEL 7',
  'OTRO'
];

// Mock data for responsables - Importado desde la página de Responsables
const initialResponsables = [
  { 
    id: 1, 
    nombre: 'Carlos Martínez', 
    cargo: 'Comisario Distrital',
    entidad: 'Comisaría Distrital',
    contacto: 'cmartinez@policia.gob.pe',
    telefono: '987654321'
  },
  { 
    id: 2, 
    nombre: 'Laura Sánchez', 
    cargo: 'Gerente de Seguridad',
    entidad: 'Municipalidad Distrital',
    contacto: 'lsanchez@municipalidad.gob.pe',
    telefono: '987654322'
  },
  { 
    id: 3, 
    nombre: 'Pedro Gómez', 
    cargo: 'Fiscal Provincial',
    entidad: 'Ministerio Público',
    contacto: 'pgomez@mpfn.gob.pe',
    telefono: '987654323'
  },
  { 
    id: 4, 
    nombre: 'Ana Torres', 
    cargo: 'Directora',
    entidad: 'Hospital Distrital',
    contacto: 'atorres@minsa.gob.pe',
    telefono: '987654324'
  },
  { 
    id: 5, 
    nombre: 'Roberto Díaz', 
    cargo: 'Coordinador',
    entidad: 'Juntas Vecinales',
    contacto: 'rdiaz@juntasvecinales.org',
    telefono: '987654325'
  },
];

// Convertir los responsables a formato compatible con los selectores
const responsables = listaAliados;

// Unidades de medida
const unidadesMedida = [
  'Patrullajes',
  'Talleres',
  'Equipos',
  'Operativos',
  'Charlas',
  'Reuniones',
  'Campañas',
  'Intervenciones',
  'Informes',
  'Actividades',
  'Sesiones',
  'Casos',
  'Sistemas',
  'Documentos',
  'Personas'
];

// Datos de trimestres
const trimestres = [
  { id: 1, nombre: 'Trimestre I - 2025', fechaInicio: new Date(2025, 0, 1), fechaFin: new Date(2025, 2, 31), estado: 'Planificado' },
  { id: 2, nombre: 'Trimestre II - 2025', fechaInicio: new Date(2025, 3, 1), fechaFin: new Date(2025, 5, 30), estado: 'Planificado' },
  { id: 3, nombre: 'Trimestre III - 2025', fechaInicio: new Date(2025, 6, 1), fechaFin: new Date(2025, 8, 30), estado: 'Planificado' },
  { id: 4, nombre: 'Trimestre IV - 2025', fechaInicio: new Date(2025, 9, 1), fechaFin: new Date(2025, 11, 31), estado: 'Planificado' },
];

// Datos iniciales de actividades
const mockActividades = [
  { 
    id: 1, 
    nombre: 'Patrullaje Integrado Sector Norte', 
    objetivo: 'OE-3',
    lineaAccion: 'LA-8',
    actividadEstrategica: 'AE-8',
    responsable: 'COMISARIA',
    unidadMedida: 'Patrullajes',
    metaProgramada: 24,
    metaEjecutada: 10,
    trimestre: 1,
    medioVerificacion: 'https://drive.google.com/file/d/1ABCxyz123/view',
    estado: 'En Progreso' 
  },
  { 
    id: 2, 
    nombre: 'Capacitación Juntas Vecinales', 
    objetivo: 'OE-1', 
    lineaAccion: 'LA-2',
    actividadEstrategica: 'AE-2',
    responsable: 'CODISEC',
    unidadMedida: 'Talleres',
    metaProgramada: 12,
    metaEjecutada: 0,
    trimestre: 1,
    medioVerificacion: '',
    estado: 'Planificada' 
  },
  { 
    id: 3, 
    nombre: 'Instalación Cámaras de Seguridad', 
    objetivo: 'OE-2', 
    lineaAccion: 'LA-6',
    actividadEstrategica: 'AE-6',
    responsable: 'MUNICIPALIDAD DE LIMA',
    unidadMedida: 'Equipos',
    metaProgramada: 18,
    metaEjecutada: 18,
    trimestre: 1,
    medioVerificacion: 'https://drive.google.com/file/d/1XYZabc456/view',
    estado: 'Completada' 
  },
  { 
    id: 4, 
    nombre: 'Operativo Conjunto con Fiscalía', 
    objetivo: 'OE-4', 
    lineaAccion: 'LA-14',
    actividadEstrategica: 'AE-14',
    responsable: 'FISCALÍA DE FAMILIA',
    unidadMedida: 'Operativos',
    metaProgramada: 6,
    metaEjecutada: 3,
    trimestre: 1,
    medioVerificacion: 'https://drive.google.com/file/d/1DEFghi789/view',
    estado: 'En Progreso' 
  },
  { 
    id: 5, 
    nombre: 'Charlas Prevención en Colegios', 
    objetivo: 'OE-1', 
    lineaAccion: 'LA-1',
    actividadEstrategica: 'AE-1',
    responsable: 'EDUCACIÓN, CULTURA Y DEPORTE',
    unidadMedida: 'Charlas',
    metaProgramada: 20,
    metaEjecutada: 0,
    trimestre: 2,
    medioVerificacion: '',
    estado: 'Planificada' 
  },
];

export default function Actividades() {
  const [actividades, setActividades] = useState(mockActividades);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isTrimestreDialogOpen, setIsTrimestreDialogOpen] = useState(false);
  const [currentActividad, setCurrentActividad] = useState<any>(null);
  const [currentTrimestre, setCurrentTrimestre] = useState(1);
  const [tabView, setTabView] = useState("todos");
  const [filtroObjetivo, setFiltroObjetivo] = useState("todos");
  const [filtroLineaAccion, setFiltroLineaAccion] = useState("todos");
  const [lineasAccionDisponibles, setLineasAccionDisponibles] = useState<any[]>([]);
  const [otroAliado, setOtroAliado] = useState('');
  const [otraActividad, setOtraActividad] = useState('');
  const [isAdminDialogOpen, setIsAdminDialogOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    nombre: '',
    objetivo: '',
    lineaAccion: '',
    actividadEstrategica: '',
    responsable: '',
    unidadMedida: '',
    metaProgramada: '',
    metaEjecutada: '',
    trimestre: '1',
    medioVerificacion: ''
  });

  const [actividadesEstrategicasDisponibles, setActividadesEstrategicasDisponibles] = useState<any[]>([]);

  // Actualiza las líneas de acción disponibles cuando cambia el objetivo seleccionado
  const actualizarLineasAccion = (objetivoCodigo: string) => {
    if (!objetivoCodigo) {
      setLineasAccionDisponibles([]);
      return;
    }
    
    const objetivo = objetivosEstrategicos.find(obj => obj.codigo === objetivoCodigo);
    if (objetivo) {
      setLineasAccionDisponibles(objetivo.lineasAccion);
    } else {
      setLineasAccionDisponibles([]);
    }
  };

  // Actualiza las actividades estratégicas disponibles cuando cambia la línea de acción
  const actualizarActividadesEstrategicas = (lineaAccionCodigo: string) => {
    if (!lineaAccionCodigo) {
      setActividadesEstrategicasDisponibles([]);
      return;
    }
    
    const actividadesFiltradas = actividadesEstrategicas.filter(
      act => act.lineaAccion === lineaAccionCodigo && act.activo
    );
    
    setActividadesEstrategicasDisponibles(actividadesFiltradas);
  };
  
  // Función para activar/desactivar una actividad estratégica
  const toggleActividadEstrategica = (id: number) => {
    const updatedActividades = actividadesEstrategicas.map(act => 
      act.id === id ? { ...act, activo: !act.activo } : act
    );
    setActividadesEstrategicas(updatedActividades);
    
    // Si hay una línea de acción seleccionada, actualizar las actividades disponibles
    if (formData.lineaAccion) {
      actualizarActividadesEstrategicas(formData.lineaAccion);
    }
    
    toast.success(`Actividad ${actividadesEstrategicas.find(a => a.id === id)?.activo ? 'desactivada' : 'activada'} exitosamente`);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'objetivo') {
      actualizarLineasAccion(value);
      setFormData(prev => ({
        ...prev,
        lineaAccion: '',
        actividadEstrategica: ''
      }));
    }

    if (name === 'lineaAccion') {
      actualizarActividadesEstrategicas(value);
      setFormData(prev => ({
        ...prev,
        actividadEstrategica: ''
      }));
    }

    if (name === 'responsable' && value === 'OTRO') {
      setOtroAliado('');
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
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

  const filteredActividades = actividades.filter((actividad) => {
    // Filtrar por búsqueda
    const matchesSearch = 
      actividad.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      actividad.responsable.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filtrar por objetivo
    const matchesObjetivo = filtroObjetivo === 'todos' || actividad.objetivo === filtroObjetivo;
    
    // Filtrar por línea de acción
    const matchesLineaAccion = filtroLineaAccion === 'todos' || actividad.lineaAccion === filtroLineaAccion;
    
    // Filtrar por trimestre
    const matchesTrimestre = tabView === 'todos' || actividad.trimestre.toString() === tabView;
    
    return matchesSearch && matchesObjetivo && matchesLineaAccion && matchesTrimestre;
  });

  const handleCreateActividad = () => {
    // Validate form
    if (!formData.nombre || !formData.objetivo || !formData.lineaAccion || !formData.actividadEstrategica || 
        !formData.responsable || !formData.unidadMedida || !formData.metaProgramada || !formData.trimestre) {
      toast.error('Por favor complete todos los campos obligatorios');
      return;
    }

    // Validar si es "OTRO" aliado y si se ha ingresado el valor
    if (formData.responsable === 'OTRO' && !otroAliado) {
      toast.error('Por favor ingrese el nombre del aliado');
      return;
    }

    const finalResponsable = formData.responsable === 'OTRO' ? otroAliado : formData.responsable;

    const newActividad = {
      id: actividades.length + 1,
      nombre: formData.nombre,
      objetivo: formData.objetivo,
      lineaAccion: formData.lineaAccion,
      actividadEstrategica: formData.actividadEstrategica,
      responsable: finalResponsable,
      unidadMedida: formData.unidadMedida,
      metaProgramada: parseInt(formData.metaProgramada),
      metaEjecutada: parseInt(formData.metaEjecutada || '0'),
      trimestre: parseInt(formData.trimestre),
      medioVerificacion: formData.medioVerificacion,
      estado: 'Planificada'
    };

    setActividades([...actividades, newActividad]);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Actividad creada exitosamente');
  };

  const handleEditActividad = (actividad: any) => {
    setCurrentActividad(actividad);
    
    // Actualizar líneas de acción disponibles para el objetivo seleccionado
    actualizarLineasAccion(actividad.objetivo);
    
    // Actualizar actividades estratégicas disponibles para la línea de acción
    actualizarActividadesEstrategicas(actividad.lineaAccion);

    // Si el responsable no está en la lista, establecerlo como "OTRO" y guardar el valor personalizado
    if (!listaAliados.includes(actividad.responsable) && actividad.responsable !== 'OTRO') {
      setOtroAliado(actividad.responsable);
      setFormData({
        nombre: actividad.nombre,
        objetivo: actividad.objetivo,
        lineaAccion: actividad.lineaAccion,
        actividadEstrategica: actividad.actividadEstrategica,
        responsable: 'OTRO',
        unidadMedida: actividad.unidadMedida,
        metaProgramada: actividad.metaProgramada?.toString() || '',
        metaEjecutada: actividad.metaEjecutada?.toString() || '0',
        trimestre: actividad.trimestre?.toString() || '1',
        medioVerificacion: actividad.medioVerificacion || ''
      });
    } else {
      setFormData({
        nombre: actividad.nombre,
        objetivo: actividad.objetivo,
        lineaAccion: actividad.lineaAccion,
        actividadEstrategica: actividad.actividadEstrategica,
        responsable: actividad.responsable,
        unidadMedida: actividad.unidadMedida,
        metaProgramada: actividad.metaProgramada?.toString() || '',
        metaEjecutada: actividad.metaEjecutada?.toString() || '0',
        trimestre: actividad.trimestre?.toString() || '1',
        medioVerificacion: actividad.medioVerificacion || ''
      });
    }
    
    setIsDialogOpen(true);
  };

  const handleUpdateActividad = () => {
    // Validate form
    if (!formData.nombre || !formData.objetivo || !formData.lineaAccion || !formData.actividadEstrategica || 
        !formData.responsable || !formData.unidadMedida || !formData.metaProgramada || !formData.trimestre) {
      toast.error('Por favor complete todos los campos obligatorios');
      return;
    }

    // Validar si es "OTRO" aliado y si se ha ingresado el valor
    if (formData.responsable === 'OTRO' && !otroAliado) {
      toast.error('Por favor ingrese el nombre del aliado');
      return;
    }

    const finalResponsable = formData.responsable === 'OTRO' ? otroAliado : formData.responsable;

    const updatedActividades = actividades.map(actividad => {
      if (actividad.id === currentActividad.id) {
        const metaEjecutada = parseInt(formData.metaEjecutada || '0');
        const metaProgramada = parseInt(formData.metaProgramada);
        
        let estado = 'Planificada';
        if (metaEjecutada > 0) {
          estado = metaEjecutada >= metaProgramada ? 'Completada' : 'En Progreso';
        }
        
        return {
          ...actividad,
          nombre: formData.nombre,
          objetivo: formData.objetivo,
          lineaAccion: formData.lineaAccion,
          actividadEstrategica: formData.actividadEstrategica,
          responsable: finalResponsable,
          unidadMedida: formData.unidadMedida,
          metaProgramada: parseInt(formData.metaProgramada),
          metaEjecutada: metaEjecutada,
          trimestre: parseInt(formData.trimestre),
          medioVerificacion: formData.medioVerificacion,
          estado
        };
      }
      return actividad;
    });

    setActividades(updatedActividades);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Actividad actualizada exitosamente');
  };

  const handleDeleteActividad = (id: number) => {
    const updatedActividades = actividades.filter(actividad => actividad.id !== id);
    setActividades(updatedActividades);
    toast.success('Actividad eliminada exitosamente');
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      objetivo: '',
      lineaAccion: '',
      actividadEstrategica: '',
      responsable: '',
      unidadMedida: '',
      metaProgramada: '',
      metaEjecutada: '',
      trimestre: '1',
      medioVerificacion: ''
    });
    setCurrentActividad(null);
    setLineasAccionDisponibles([]);
    setActividadesEstrategicasDisponibles([]);
    setOtroAliado('');
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleChangeTrimestre = (trimestre: number) => {
    setCurrentTrimestre(trimestre);
    setIsTrimestreDialogOpen(false);
    setTabView(trimestre.toString());
    toast.success(`Trimestre ${trimestre} seleccionado`);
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

  const getActividadEstrategicaDescripcion = (codigo: string) => {
    const actividad = actividadesEstrategicas.find(act => act.codigo === codigo);
    return actividad ? actividad.descripcion : '';
  };

  const getTrimestreNombre = (id: number) => {
    const trimestre = trimestres.find(t => t.id === id);
    return trimestre ? trimestre.nombre : `Trimestre ${id}`;
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Planificación de Actividades Estratégicas</h1>
          <p className="text-muted-foreground">
            Gestione las actividades planificadas para su CODISEC según objetivos estratégicos y líneas de acción.
          </p>
        </div>

        <Tabs value={tabView} onValueChange={setTabView} className="mb-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="todos">Todos</TabsTrigger>
              <TabsTrigger value="1">Trimestre I</TabsTrigger>
              <TabsTrigger value="2">Trimestre II</TabsTrigger>
              <TabsTrigger value="3">Trimestre III</TabsTrigger>
              <TabsTrigger value="4">Trimestre IV</TabsTrigger>
            </TabsList>
            
            <Button variant="outline" onClick={() => setIsTrimestreDialogOpen(true)} className="gap-2">
              <Calendar className="h-4 w-4" />
              Cambiar Trimestre
            </Button>
          </div>
        </Tabs>

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-3/4">
            <div className="relative w-full sm:w-1/3">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar actividades..."
                className="w-full pl-8"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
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
                      {objetivo.codigo}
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
                      {linea.codigo}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsAdminDialogOpen(true)} className="gap-1">
              <Edit className="h-4 w-4" />
              Administrar Actividades
            </Button>
            <Button onClick={openCreateDialog} className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Nueva Actividad
            </Button>
          </div>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Actividad</TableHead>
                <TableHead>Objetivo / Línea de Acción</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead className="text-center">Meta</TableHead>
                <TableHead className="text-center">Trimestre</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="w-[80px]"></TableHead>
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
                    <TableCell className="font-medium">{actividad.nombre}</TableCell>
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
                    <TableCell>{actividad.responsable}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center">
                        <span>
                          {actividad.metaEjecutada} / {actividad.metaProgramada}
                        </span>
                        <span className="text-xs text-muted-foreground">({actividad.unidadMedida})</span>
                        {actividad.metaProgramada > 0 && (
                          <div className="w-full bg-muted h-1 rounded-full mt-1">
                            <div 
                              className="bg-primary h-1 rounded-full"
                              style={{ width: `${(actividad.metaEjecutada / actividad.metaProgramada) * 100}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="bg-primary/5">
                        {getTrimestreNombre(actividad.trimestre)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={
                        actividad.estado === 'Completada' ? 'default' :
                        actividad.estado === 'En Progreso' ? 'secondary' : 'outline'
                      }>
                        {actividad.estado}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditActividad(actividad)} className="gap-2">
                            <Edit className="h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          {actividad.medioVerificacion && (
                            <DropdownMenuItem asChild className="gap-2">
                              <a href={actividad.medioVerificacion} target="_blank" rel="noopener noreferrer">
                                <FileText className="h-4 w-4" />
                                Ver Documento
                              </a>
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDeleteActividad(actividad.id)} className="gap-2 text-destructive focus:text-destructive">
                            <Trash2 className="h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Dialog para crear/editar actividad */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{currentActividad ? 'Editar Actividad' : 'Crear Nueva Actividad'}</DialogTitle>
              <DialogDescription>
                {currentActividad 
                  ? 'Modifique los detalles de la actividad seleccionada.' 
                  : 'Complete el formulario para crear una nueva actividad estratégica.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre de la Actividad *</Label>
                <Input 
                  id="nombre"
                  name="nombre"
                  placeholder="Ej. Patrullaje Integrado Sector Norte"
                  value={formData.nombre}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="objetivo">Objetivo Estratégico *</Label>
                  <Select 
                    value={formData.objetivo} 
                    onValueChange={(value) => handleSelectChange('objetivo', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un objetivo" />
                    </SelectTrigger>
                    <SelectContent className="max-w-[350px] max-h-[300px] overflow-y-auto">
                      {objetivosEstrategicos.map((objetivo) => (
                        <SelectItem key={objetivo.codigo} value={objetivo.codigo} className="py-3">
                          <div className="flex flex-col">
                            <span className="font-semibold">{objetivo.codigo}</span>
                            <span className="text-xs text-wrap">{objetivo.descripcion}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lineaAccion">Línea de Acción *</Label>
                  <Select 
                    value={formData.lineaAccion} 
                    onValueChange={(value) => handleSelectChange('lineaAccion', value)}
                    disabled={!formData.objetivo}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={formData.objetivo ? "Seleccione una línea" : "Primero seleccione un objetivo"} />
                    </SelectTrigger>
                    <SelectContent className="max-w-[350px] max-h-[300px] overflow-y-auto">
                      {lineasAccionDisponibles.map((linea) => (
                        <SelectItem key={linea.codigo} value={linea.codigo} className="py-3">
                          <div className="flex flex-col">
                            <span className="font-semibold">{linea.codigo}</span>
                            <span className="text-xs text-wrap">{linea.descripcion}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="responsable">Responsable *</Label>
                  <Select 
                    value={formData.responsable} 
                    onValueChange={(value) => handleSelectChange('responsable', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un responsable" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px] overflow-y-auto">
                      {responsables.map((responsable) => (
                        <SelectItem key={responsable} value={responsable}>
                          {responsable}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.responsable === 'OTRO' && (
                    <div className="mt-2">
                      <Input
                        placeholder="Ingrese el nombre del responsable"
                        value={otroAliado}
                        onChange={(e) => setOtroAliado(e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="unidadMedida">Unidad de Medida *</Label>
                  <Select 
                    value={formData.unidadMedida} 
                    onValueChange={(value) => handleSelectChange('unidadMedida', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione una unidad" />
                    </SelectTrigger>
                    <SelectContent>
                      {unidadesMedida.map((unidad) => (
                        <SelectItem key={unidad} value={unidad}>
                          {unidad}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="metaProgramada">Meta Programada *</Label>
                  <Input 
                    id="metaProgramada"
                    name="metaProgramada"
                    type="number"
                    placeholder="Ej. 24"
                    value={formData.metaProgramada}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="metaEjecutada">Meta Ejecutada</Label>
                  <Input 
                    id="metaEjecutada"
                    name="metaEjecutada"
                    type="number"
                    placeholder="Ej. 10"
                    value={formData.metaEjecutada}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="actividadEstrategica">Actividad Estratégica *</Label>
                  <Select 
                    value={formData.actividadEstrategica} 
                    onValueChange={(value) => {
                      handleSelectChange('actividadEstrategica', value);
                      // Si es una actividad "OTRA", limpiar el campo de texto
                      if (value.includes('OTRA')) {
                        setOtraActividad('');
                      }
                    }}
                    disabled={!formData.lineaAccion}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={formData.lineaAccion ? "Seleccione una actividad" : "Primero seleccione una línea"} />
                    </SelectTrigger>
                    <SelectContent>
                      {actividadesEstrategicasDisponibles.map((actividad) => (
                        <SelectItem key={actividad.codigo} value={actividad.codigo}>
                          {actividad.codigo}: {actividad.descripcion}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.actividadEstrategica && formData.actividadEstrategica.includes('OTRA') && (
                    <div className="mt-2">
                      <Input
                        placeholder="Describa la actividad estratégica"
                        value={otraActividad}
                        onChange={(e) => setOtraActividad(e.target.value)}
                      />
                    </div>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="trimestre">Trimestre *</Label>
                  <Select 
                    value={formData.trimestre} 
                    onValueChange={(value) => handleSelectChange('trimestre', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un trimestre" />
                    </SelectTrigger>
                    <SelectContent>
                      {trimestres.map((trimestre) => (
                        <SelectItem key={trimestre.id} value={trimestre.id.toString()}>
                          {trimestre.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="medioVerificacion">Medio de Verificación (URL)</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="medioVerificacion"
                      name="medioVerificacion"
                      placeholder="Ej. https://drive.google.com/file/..."
                      value={formData.medioVerificacion}
                      onChange={handleInputChange}
                    />
                    {formData.medioVerificacion && (
                      <Button variant="outline" size="icon" asChild>
                        <a href={formData.medioVerificacion} target="_blank" rel="noopener noreferrer">
                          <LinkIcon className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={currentActividad ? handleUpdateActividad : handleCreateActividad}>
                {currentActividad ? 'Guardar Cambios' : 'Crear Actividad'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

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
                  variant={currentTrimestre === trimestre.id ? "default" : "outline"}
                  className="justify-start h-auto py-3 px-4"
                  onClick={() => handleChangeTrimestre(trimestre.id)}
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5" />
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{trimestre.nombre}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(trimestre.fechaInicio).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })} - {new Date(trimestre.fechaFin).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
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
        
        {/* Dialog para administrar actividades estratégicas */}
        <Dialog open={isAdminDialogOpen} onOpenChange={setIsAdminDialogOpen}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Administrar Actividades Estratégicas</DialogTitle>
              <DialogDescription>
                Active o desactive actividades estratégicas para cada línea de acción.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-1 gap-4">
                <Select 
                  value={filtroObjetivo === 'todos' ? '' : filtroObjetivo}
                  onValueChange={(value) => {
                    handleFiltroObjetivoChange(value);
                    setFiltroLineaAccion('todos');
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione un objetivo estratégico" />
                  </SelectTrigger>
                  <SelectContent>
                    {objetivosEstrategicos.map((objetivo) => (
                      <SelectItem key={objetivo.codigo} value={objetivo.codigo}>
                        {objetivo.codigo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select 
                  value={filtroLineaAccion === 'todos' ? '' : filtroLineaAccion}
                  onValueChange={(value) => handleFiltroLineaAccionChange(value)}
                  disabled={!filtroObjetivo || filtroObjetivo === 'todos'}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={filtroObjetivo && filtroObjetivo !== 'todos' ? "Seleccione una línea de acción" : "Primero seleccione un objetivo"} />
                  </SelectTrigger>
                  <SelectContent>
                    {lineasAccionDisponibles.map((linea) => (
                      <SelectItem key={linea.codigo} value={linea.codigo}>
                        {linea.codigo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {filtroLineaAccion && filtroLineaAccion !== 'todos' && (
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Código</TableHead>
                        <TableHead>Descripción</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {actividadesEstrategicas
                        .filter(act => act.lineaAccion === filtroLineaAccion)
                        .map((actividad) => (
                          <TableRow key={actividad.id}>
                            <TableCell>{actividad.codigo}</TableCell>
                            <TableCell className="font-medium">
                              {actividad.descripcion}
                            </TableCell>
                            <TableCell className="text-center">
                              <Button 
                                variant={actividad.activo ? "outline" : "destructive"} 
                                size="sm"
                                onClick={() => toggleActividadEstrategica(actividad.id)}
                              >
                                {actividad.activo ? 'Activa' : 'Inactiva'}
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button onClick={() => setIsAdminDialogOpen(false)}>
                Cerrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}