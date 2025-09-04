import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, PlusCircle, Users, Tag, ListFilter } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import { cn } from '@/lib/utils';
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Definir tipo de evento
interface EventoType {
  id: number;
  title: string;
  date: Date;
  time: string;
  location: string;
  description: string;
  participants: string;
  type: string;
  categoria: string;
  subcategoria: string;
  modalidad: string;
  problematica: string;
  aliado: string;
  estado: string;
  motivo_cancelacion: string;
  fecha_original: Date | null;
}

// Mock data for events
const initialEvents: EventoType[] = [
  {
    id: 1,
    title: 'Sesión Ordinaria CODISEC',
    date: new Date(2024, 10, 15), // November 15, 2024
    time: '10:00',
    location: 'Sala de Reuniones Municipal',
    description: 'Sesión ordinaria mensual del Comité Distrital de Seguridad Ciudadana.',
    participants: 'Alcalde, Comisario, Fiscal Provincial, Director Hospital',
    type: 'meeting',
    categoria: 'EVENTOS CODISEC',
    subcategoria: 'SESION ORDINARIA',
    modalidad: 'PRESENCIAL',
    problematica: '',
    aliado: '',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null
  },
  {
    id: 2,
    title: 'Consulta Pública de Seguridad',
    date: new Date(2024, 10, 28), // November 28, 2024
    time: '16:00',
    location: 'Auditorio Principal',
    description: 'Consulta pública vecinal para recoger propuestas y percepciones sobre seguridad en el distrito.',
    participants: 'Vecinos, Juntas Vecinales, Autoridades',
    type: 'public',
    categoria: 'EVENTOS CODISEC',
    subcategoria: 'CONSULTA PUBLICA',
    modalidad: 'PRESENCIAL',
    problematica: '',
    aliado: 'COMISARIA',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null
  },
  {
    id: 3,
    title: 'Reunión de Coordinación',
    date: new Date(2024, 10, 25), // November 25, 2024
    time: '09:00',
    location: 'Oficina CODISEC',
    description: 'Coordinación para preparar la consulta pública del 28 de noviembre.',
    participants: 'Secretario Técnico, Coordinadores de Zona',
    type: 'coordination',
    categoria: 'EVENTOS CODISEC',
    subcategoria: 'REUNION INTERNA',
    modalidad: 'PRESENCIAL',
    problematica: '',
    aliado: '',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null
  },
  {
    id: 4,
    title: 'Capacitación Juntas Vecinales',
    date: new Date(2024, 10, 20), // November 20, 2024
    time: '15:30',
    location: 'Centro Comunal Sector 3',
    description: 'Capacitación sobre vigilancia comunitaria y reportes de incidencias.',
    participants: 'Juntas Vecinales, Policía Comunitaria',
    type: 'training',
    categoria: 'EVENTOS PREVENTIVOS',
    subcategoria: 'ESCUELA SEGURA',
    modalidad: 'PRESENCIAL',
    problematica: 'PREVENCIÓN DEL BULLYING, ACOSO VIRTUAL Y TRATA DE PERSONAS',
    aliado: 'COMISARIA',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null
  },
  {
    id: 5,
    title: 'Feria de Seguridad Vial',
    date: new Date(2024, 10, 22), // November 22, 2024
    time: '10:00',
    location: 'Plaza Principal',
    description: 'Feria informativa sobre seguridad vial y prevención de accidentes.',
    participants: 'Escolares, Vecinos, Autoridades',
    type: 'prevention',
    categoria: 'EVENTOS PREVENTIVOS',
    subcategoria: 'FERIA',
    modalidad: 'PRESENCIAL',
    problematica: 'FERIAS Y CAPACITACIÓN EN SEGURIDAD VIAL',
    aliado: 'SUTRAN',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null
  }
];

// Event types with their corresponding colors
const eventTypes = {
  meeting: { label: 'Sesión', color: 'bg-blue-500' },
  public: { label: 'Consulta Pública', color: 'bg-green-500' },
  coordination: { label: 'Coordinación', color: 'bg-amber-500' },
  training: { label: 'Capacitación', color: 'bg-purple-500' },
  prevention: { label: 'Prevención', color: 'bg-red-500' },
  workshop: { label: 'Taller', color: 'bg-indigo-500' },
  other: { label: 'Otro', color: 'bg-gray-500' }
};

// Categorías de eventos
const categoriasEvento = [
  'EVENTOS PREVENTIVOS',
  'EVENTOS CODISEC'
];

// Subcategorías por categoría
const subcategoriasEventos = {
  'EVENTOS PREVENTIVOS': [
    'G.P.A.I.',
    'ESCUELA SEGURA',
    'PROYECTO DE VIDA',
    'FERIA',
    'DINAMICAS',
    'CLAUSURA',
    'OTROS'
  ],
  'EVENTOS CODISEC': [
    'SESION ORDINARIA',
    'SESION EXTRAORDINARIA',
    'CONSULTA PUBLICA',
    'MESA DE TRABAJO',
    'REUNION EXTERNA',
    'REUNION INTERNA'
  ]
};

// Modalidades de evento
const modalidadesEvento = [
  'PRESENCIAL',
  'VIRTUAL'
];

// Problemáticas o temáticas
const problematicasEventos = [
  'VIOLENCIA SEXUAL',
  'FERIAS Y CAPACITACIÓN EN SEGURIDAD VIAL',
  'SALUD MENTAL/ HABILIDADES SOCIALES',
  'PREVENCIÓN DEL BULLYING, ACOSO VIRTUAL Y TRATA DE PERSONAS',
  'PREVENCIÓN DEL CONSUMO DE DROGAS Y ALCOHOL',
  'DERECHOS DEL NIÑO, NIÑA Y ADOLESCENTE',
  'PREVENCIÓN DE EMBARAZO PRECOZ Y ENFERMEDADES DE TRASMISIÓN SEXUAL',
  'TENENCIA RESPONSABLE DE MASCOTAS',
  'PRIMEROS AUXILIOS Y PREVENCIÓN DE ACCIDENTES',
  'PRIMEROS AUXILIOS PSICOLÓGICOS ANTE DESASTRES',
  'MOCHILA DE EMERGENCIA',
  'USO DE EXTINTORES',
  'CAMPEONATOS DEPORTIVOS',
  'TEATRO, CLOWN Y TÍTERES',
  'Otra...'
];

// Lista de aliados
const aliadosEventos = [
  'CEM',
  'SUTRAN',
  'DEVIDA',
  'COMISARIA',
  'DIRECCION DE TRATA DE PERSONAS',
  'FISCALÍA DE FAMILIA',
  'DIRANDRO',
  'DIRCOTE',
  'SUBPREFECTURA',
  'DIRECCION DE FAMILIA DE LA PNP',
  'DEFENSORIA DEL PUEBLO',
  'SERENAZGO',
  'GRD',
  'DESARROLLO ECONOMICO',
  'EDUCACIÓN, CULTURA Y DEPORTE',
  'DESARROLLO HUMANO',
  'SALUD Y PROGRAMAS SOCIALES',
  'SUCAMEC',
  'MIGRACIONES',
  'CODISEC',
  'DIRIS LIMA SUR',
  'BARRIO SEGURO',
  'HOMBRES POR LA IGUALDAD',
  'CENTRO CULTURAL UNM SAN MARCOS',
  'FAP',
  'MARINA',
  'MINISTERIO DE TRABAJO',
  'DIRECCIÓN DE TRÁNSITO PNP',
  'DIRSECIU PNP',
  'HALCONES PNP',
  'MUNICIPALIDAD DE LIMA',
  'UNIDAD CANINA'
];

export default function Agenda() {
  const [events, setEvents] = useState<EventoType[]>(initialEvents);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventoType | null>(null);
  const [isViewingEvent, setIsViewingEvent] = useState(false);
  const [otraProblematica, setOtraProblematica] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    date: new Date(),
    time: '',
    location: '',
    description: '',
    participants: '',
    type: 'meeting',
    categoria: 'EVENTOS CODISEC',
    subcategoria: 'SESION ORDINARIA',
    modalidad: 'PRESENCIAL',
    problematica: '',
    aliado: '',
    estado: 'activo',
    motivo_cancelacion: '',
    fecha_original: null as Date | null
  });

  const [currentSubcategorias, setCurrentSubcategorias] = useState<string[]>(
    subcategoriasEventos['EVENTOS CODISEC']
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSelectChange = (name: string, value: any) => {
    if (name === 'categoria') {
      // Actualizar las subcategorías disponibles según la categoría seleccionada
      const newSubcategorias = subcategoriasEventos[value as keyof typeof subcategoriasEventos] || [];
      setCurrentSubcategorias(newSubcategorias);
      
      // Resetear la subcategoría seleccionada
      setFormData({
        ...formData,
        [name]: value,
        subcategoria: newSubcategorias.length > 0 ? newSubcategorias[0] : '',
        problematica: value === 'EVENTOS PREVENTIVOS' ? problematicasEventos[0] : '',
        aliado: value === 'EVENTOS PREVENTIVOS' ? aliadosEventos[0] : ''
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setFormData({
        ...formData,
        date: date
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      date: new Date(),
      time: '',
      location: '',
      description: '',
      participants: '',
      type: 'meeting',
      categoria: 'EVENTOS CODISEC',
      subcategoria: 'SESION ORDINARIA',
      modalidad: 'PRESENCIAL',
      problematica: '',
      aliado: '',
      estado: 'activo',
      motivo_cancelacion: '',
      fecha_original: null
    });
    setOtraProblematica('');
    setCurrentSubcategorias(subcategoriasEventos['EVENTOS CODISEC']);
    setSelectedEvent(null);
    setIsViewingEvent(false);
  };

  const openCreateEventDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const openViewEventDialog = (event: any) => {
    setSelectedEvent(event);
    setIsViewingEvent(true);
    setIsDialogOpen(true);
  };

  const openEditEventDialog = (event: any) => {
    setSelectedEvent(event);
    setCurrentSubcategorias(subcategoriasEventos[event.categoria as keyof typeof subcategoriasEventos] || []);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      participants: event.participants,
      type: event.type,
      categoria: event.categoria,
      subcategoria: event.subcategoria,
      modalidad: event.modalidad,
      problematica: event.problematica,
      aliado: event.aliado,
      estado: event.estado || 'activo',
      motivo_cancelacion: event.motivo_cancelacion || '',
      fecha_original: event.fecha_original || null
    });
    if (event.problematica && !problematicasEventos.includes(event.problematica)) {
      setOtraProblematica(event.problematica);
    } else {
      setOtraProblematica('');
    }
    setIsViewingEvent(false);
    setIsDialogOpen(true);
  };

  const handleCreateEvent = () => {
    // Validate form
    if (!formData.title || !formData.date || !formData.time) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const finalProblematica = formData.problematica === 'Otra...' ? otraProblematica : formData.problematica;

    const newEvent: EventoType = {
      id: events.length + 1,
      title: formData.title,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      description: formData.description,
      participants: formData.participants,
      type: formData.type,
      categoria: formData.categoria,
      subcategoria: formData.subcategoria,
      modalidad: formData.modalidad,
      problematica: finalProblematica,
      aliado: formData.aliado,
      estado: 'activo',
      motivo_cancelacion: '',
      fecha_original: null
    };

    setEvents([...events, newEvent]);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Evento creado exitosamente');
  };

  const handleUpdateEvent = () => {
    // Validate form
    if (!formData.title || !formData.date || !formData.time) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const finalProblematica = formData.problematica === 'Otra...' ? otraProblematica : formData.problematica;

    const updatedEvents = events.map(event => {
      if (event.id === selectedEvent.id) {
        return {
          ...event,
          title: formData.title,
          date: formData.date,
          time: formData.time,
          location: formData.location,
          description: formData.description,
          participants: formData.participants,
          type: formData.type,
          categoria: formData.categoria,
          subcategoria: formData.subcategoria,
          modalidad: formData.modalidad,
          problematica: finalProblematica,
          aliado: formData.aliado,
          estado: formData.estado,
          motivo_cancelacion: formData.motivo_cancelacion,
          fecha_original: formData.fecha_original
        };
      }
      return event;
    });

    setEvents(updatedEvents);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Evento actualizado exitosamente');
  };
  
  const handleCancelEvent = () => {
    if (!selectedEvent) return;
    
    // Abrir diálogo para confirmar y obtener motivo de cancelación
    const motivo = window.prompt('Ingrese el motivo de la cancelación:');
    if (motivo === null) return; // Usuario canceló el prompt
    
    const updatedEvents = events.map(event => {
      if (event.id === selectedEvent.id) {
        return {
          ...event,
          estado: 'cancelado',
          motivo_cancelacion: motivo
        };
      }
      return event;
    });
    
    setEvents(updatedEvents);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Evento cancelado exitosamente');
  };
  
  const handlePostponeEvent = () => {
    if (!selectedEvent) return;
    
    // Guardar la fecha original antes de cambiarla
    setFormData({
      ...formData,
      fecha_original: selectedEvent.date
    });
    
    toast.info('Seleccione la nueva fecha y hora para el evento postergado');
    setIsViewingEvent(false);
  };

  const handleDeleteEvent = () => {
    const updatedEvents = events.filter(event => event.id !== selectedEvent.id);
    setEvents(updatedEvents);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Evento eliminado exitosamente');
  };

  // Filter events for the selected date
  const eventsForSelectedDate = events.filter(event => 
    selectedDate && 
    event.date.getDate() === selectedDate.getDate() && 
    event.date.getMonth() === selectedDate.getMonth() && 
    event.date.getFullYear() === selectedDate.getFullYear()
  );
  
  // Filter upcoming events (today and future)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcomingEvents = events
    .filter(event => event.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3);

  // Function to get event dates for calendar highlighting
  const getEventDates = () => {
    const dates: { [key: string]: string } = {};
    events.forEach(event => {
      const dateStr = format(event.date, 'yyyy-MM-dd');
      dates[dateStr] = event.type;
    });
    return dates;
  };

  const eventDates = getEventDates();

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Agenda de Eventos CODISEC</h1>
          <p className="text-muted-foreground">
            Gestione y visualice todos los eventos programados para su comité.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Calendar and events for selected date */}
          <div className="lg:w-2/3 space-y-6">
            <div className="bg-card border rounded-lg p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Calendario de Eventos</h2>
                <div className="flex gap-2">
                  {Object.entries(eventTypes).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-1">
                      <div className={`w-3 h-3 rounded-full ${value.color}`}></div>
                      <span className="text-xs text-muted-foreground">{value.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Multiple Calendar components for 3 months */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Current Month Calendar */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    {format(new Date(), "MMMM yyyy", { locale: es })}
                  </h3>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    className="border rounded-md p-3 w-full"
                    locale={es}
                    month={new Date()}
                    modifiers={{
                      meeting: (date) => {
                        const dateStr = format(date, 'yyyy-MM-dd');
                        return eventDates[dateStr] === 'meeting';
                      },
                      public: (date) => {
                        const dateStr = format(date, 'yyyy-MM-dd');
                        return eventDates[dateStr] === 'public';
                      },
                      coordination: (date) => {
                        const dateStr = format(date, 'yyyy-MM-dd');
                        return eventDates[dateStr] === 'coordination';
                      },
                      training: (date) => {
                        const dateStr = format(date, 'yyyy-MM-dd');
                        return eventDates[dateStr] === 'training';
                      },
                      prevention: (date) => {
                        const dateStr = format(date, 'yyyy-MM-dd');
                        return eventDates[dateStr] === 'prevention';
                      }
                    }}
                    modifiersStyles={{
                      meeting: { 
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: 'hsl(var(--primary))' 
                      },
                      public: { 
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: 'rgb(34 197 94)' 
                      },
                      coordination: { 
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: 'rgb(245 158 11)' 
                      },
                      training: { 
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: 'rgb(168 85 247)' 
                      },
                      prevention: { 
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: 'rgb(239 68 68)' 
                      }
                    }}
                  />
                </div>
                
                {/* Next Month Calendar */}
                <div>
                  {(() => {
                    const nextMonth = new Date();
                    nextMonth.setMonth(nextMonth.getMonth() + 1);
                    return (
                      <>
                        <h3 className="text-lg font-semibold mb-2">
                          {format(nextMonth, "MMMM yyyy", { locale: es })}
                        </h3>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={handleDateSelect}
                          className="border rounded-md p-3 w-full"
                          locale={es}
                          month={nextMonth}
                          modifiers={{
                            meeting: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'meeting';
                            },
                            public: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'public';
                            },
                            coordination: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'coordination';
                            },
                            training: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'training';
                            },
                            prevention: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'prevention';
                            }
                          }}
                          modifiersStyles={{
                            meeting: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'hsl(var(--primary))' 
                            },
                            public: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(34 197 94)' 
                            },
                            coordination: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(245 158 11)' 
                            },
                            training: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(168 85 247)' 
                            },
                            prevention: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(239 68 68)' 
                            }
                          }}
                        />
                      </>
                    );
                  })()}
                </div>
                
                {/* Two Months Ahead Calendar */}
                <div>
                  {(() => {
                    const twoMonthsAhead = new Date();
                    twoMonthsAhead.setMonth(twoMonthsAhead.getMonth() + 2);
                    return (
                      <>
                        <h3 className="text-lg font-semibold mb-2">
                          {format(twoMonthsAhead, "MMMM yyyy", { locale: es })}
                        </h3>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={handleDateSelect}
                          className="border rounded-md p-3 w-full"
                          locale={es}
                          month={twoMonthsAhead}
                          modifiers={{
                            meeting: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'meeting';
                            },
                            public: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'public';
                            },
                            coordination: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'coordination';
                            },
                            training: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'training';
                            },
                            prevention: (date) => {
                              const dateStr = format(date, 'yyyy-MM-dd');
                              return eventDates[dateStr] === 'prevention';
                            }
                          }}
                          modifiersStyles={{
                            meeting: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'hsl(var(--primary))' 
                            },
                            public: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(34 197 94)' 
                            },
                            coordination: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(245 158 11)' 
                            },
                            training: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(168 85 247)' 
                            },
                            prevention: { 
                              fontWeight: 'bold',
                              color: 'white',
                              backgroundColor: 'rgb(239 68 68)' 
                            }
                          }}
                        />
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Events for selected date */}
            <div className="bg-card border rounded-lg p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold">
                    Eventos para {selectedDate ? format(selectedDate, "dd 'de' MMMM, yyyy", { locale: es }) : 'fecha seleccionada'}
                  </h2>
                  {eventsForSelectedDate.length === 0 && (
                    <p className="text-sm text-muted-foreground">No hay eventos programados para esta fecha</p>
                  )}
                </div>
                <Button onClick={openCreateEventDialog} size="sm" className="gap-1">
                  <PlusCircle className="h-4 w-4" />
                  Añadir Evento
                </Button>
              </div>
              
              {eventsForSelectedDate.length > 0 && (
                <div className="space-y-4">
                  {eventsForSelectedDate.map(event => (
                    <Card key={event.id} className="overflow-hidden">
                      <div 
                        className={`h-1.5 w-full ${eventTypes[event.type as keyof typeof eventTypes]?.color || 'bg-gray-500'}`} 
                      />
                      <CardHeader className="pb-2">
                        <div className="flex justify-between">
                          <CardTitle className="text-lg">{event.title}</CardTitle>
                          <div className="flex gap-2">
                            <Badge variant="outline">
                              {event.categoria === 'EVENTOS PREVENTIVOS' ? 'Preventivo' : 'CODISEC'}
                            </Badge>
                            <Badge variant="outline" className="hidden sm:flex">
                              {event.subcategoria}
                            </Badge>
                            {event.estado === 'cancelado' && (
                              <Badge variant="destructive">CANCELADO</Badge>
                            )}
                            {event.fecha_original && (
                              <Badge variant="secondary">POSTERGADO</Badge>
                            )}
                          </div>
                        </div>
                        <CardDescription className="flex flex-wrap gap-3">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {event.time} hrs
                          </div>
                          <div className="flex items-center gap-1">
                            <Tag className="h-3.5 w-3.5" />
                            {event.modalidad}
                          </div>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pb-2">
                        {event.location && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <MapPin className="h-3.5 w-3.5" />
                            {event.location}
                          </div>
                        )}
                        {event.participants && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-3.5 w-3.5" />
                            {event.participants}
                          </div>
                        )}
                        {event.categoria === 'EVENTOS PREVENTIVOS' && event.problematica && (
                          <div className="mt-2">
                            <Badge variant="secondary" className="mt-1">
                              {event.problematica}
                            </Badge>
                          </div>
                        )}
                        {event.categoria === 'EVENTOS PREVENTIVOS' && event.aliado && (
                          <div className="mt-2 text-sm">
                            <span className="font-medium">Aliado: </span>
                            <span className="text-muted-foreground">{event.aliado}</span>
                          </div>
                        )}
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" size="sm" onClick={() => openViewEventDialog(event)}>
                          Ver Detalles
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar with upcoming events and actions */}
          <div className="lg:w-1/3 space-y-6">
            <div className="bg-card border rounded-lg p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Próximos Eventos</h2>
              </div>
              
              {upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.map(event => {
                    const isToday = format(event.date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                    
                    return (
                      <div 
                        key={event.id}
                        className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => openViewEventDialog(event)}
                      >
                        <div className={cn(
                          "min-w-10 h-10 rounded-full flex items-center justify-center text-primary-foreground",
                          eventTypes[event.type as keyof typeof eventTypes]?.color || 'bg-gray-500'
                        )}>
                          <CalendarIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-medium">{event.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {isToday ? 'HOY' : format(event.date, "dd 'de' MMMM", { locale: es })} • {event.time} hrs
                          </div>
                          <div className="flex items-center gap-2 text-xs mt-1">
                            <Badge variant="outline" className="h-5 text-xs">
                              {event.subcategoria}
                            </Badge>
                            <Badge variant="outline" className="h-5 text-xs">
                              {event.modalidad}
                            </Badge>
                          </div>
                          {event.location && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground">No hay eventos próximos</p>
              )}
              
              <div className="mt-6 pt-4 border-t border-border">
                <Button variant="outline" className="w-full gap-1" onClick={openCreateEventDialog}>
                  <PlusCircle className="h-4 w-4" />
                  Registrar Nuevo Evento
                </Button>
              </div>
            </div>

            {/* Quick stats */}
            <div className="bg-card border rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4">Resumen de Eventos</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total eventos:</span>
                  <span className="font-medium">{events.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Eventos CODISEC:</span>
                  <span className="font-medium">
                    {events.filter(event => event.categoria === 'EVENTOS CODISEC').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Eventos Preventivos:</span>
                  <span className="font-medium">
                    {events.filter(event => event.categoria === 'EVENTOS PREVENTIVOS').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Próximos 30 días:</span>
                  <span className="font-medium">
                    {events.filter(event => {
                      const today = new Date();
                      const thirtyDaysLater = new Date();
                      thirtyDaysLater.setDate(today.getDate() + 30);
                      return event.date >= today && event.date <= thirtyDaysLater;
                    }).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dialog for creating/viewing/editing events */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            {isViewingEvent ? (
              // Viewing an event
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2">
                    <DialogTitle>{selectedEvent?.title}</DialogTitle>
                    <Badge variant="outline">
                      {selectedEvent?.subcategoria}
                    </Badge>
                    {selectedEvent?.estado === 'cancelado' && (
                      <Badge variant="destructive">CANCELADO</Badge>
                    )}
                    {selectedEvent?.fecha_original && (
                      <Badge variant="secondary">POSTERGADO</Badge>
                    )}
                  </div>
                  <DialogDescription>
                    {selectedEvent && format(selectedEvent.date, "EEEE, dd 'de' MMMM, yyyy", { locale: es })} • {selectedEvent?.time} hrs
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {selectedEvent?.categoria}
                    </Badge>
                    <Badge variant="outline">
                      {selectedEvent?.modalidad}
                    </Badge>
                  </div>
                  
                  {selectedEvent?.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedEvent.location}</span>
                    </div>
                  )}
                  
                  {selectedEvent?.description && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Descripción</h4>
                      <p className="text-muted-foreground">{selectedEvent.description}</p>
                    </div>
                  )}
                  
                  {selectedEvent?.estado === 'cancelado' && selectedEvent?.motivo_cancelacion && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-destructive">Motivo de Cancelación</h4>
                      <p className="text-muted-foreground">{selectedEvent.motivo_cancelacion}</p>
                    </div>
                  )}
                  
                  {selectedEvent?.fecha_original && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Fecha Original</h4>
                      <p className="text-muted-foreground">
                        {format(selectedEvent.fecha_original, "EEEE, dd 'de' MMMM, yyyy", { locale: es })} • {selectedEvent?.time} hrs
                      </p>
                    </div>
                  )}
                  
                  {selectedEvent?.participants && (
                    <div className="space-y-2">
                      <h4 className="font-medium flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Participantes
                      </h4>
                      <p className="text-muted-foreground">{selectedEvent.participants}</p>
                    </div>
                  )}
                  
                  {selectedEvent?.categoria === 'EVENTOS PREVENTIVOS' && (
                    <>
                      {selectedEvent?.problematica && (
                        <div className="space-y-2">
                          <h4 className="font-medium">Problemática o temática</h4>
                          <p className="text-muted-foreground">{selectedEvent.problematica}</p>
                        </div>
                      )}
                      
                      {selectedEvent?.aliado && (
                        <div className="space-y-2">
                          <h4 className="font-medium">Aliado</h4>
                          <p className="text-muted-foreground">{selectedEvent.aliado}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <DialogFooter className="flex sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => openEditEventDialog(selectedEvent)}
                      size="sm"
                    >
                      Editar
                    </Button>
                    {selectedEvent?.estado !== 'cancelado' && (
                      <>
                        <Button 
                          variant="secondary" 
                          onClick={handlePostponeEvent}
                          size="sm"
                        >
                          Postergar
                        </Button>
                        <Button 
                          variant="destructive" 
                          onClick={handleCancelEvent}
                          size="sm"
                        >
                          Cancelar
                        </Button>
                      </>
                    )}
                    <Button 
                      variant="destructive" 
                      onClick={handleDeleteEvent}
                      size="sm"
                    >
                      Eliminar
                    </Button>
                  </div>
                  <Button 
                    onClick={() => setIsDialogOpen(false)}
                    size="sm"
                  >
                    Cerrar
                  </Button>
                </DialogFooter>
              </>
            ) : (
              // Creating or editing an event
              <>
                <DialogHeader>
                  <DialogTitle>{selectedEvent ? 'Editar Evento' : 'Crear Nuevo Evento'}</DialogTitle>
                  <DialogDescription>
                    {selectedEvent 
                      ? 'Modifique los detalles del evento seleccionado.' 
                      : 'Complete el formulario para registrar un nuevo evento.'}
                  </DialogDescription>
                </DialogHeader>
                <div className="w-full">
                  <Tabs defaultValue="general" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="general">Información General</TabsTrigger>
                      <TabsTrigger value="details">Detalles Específicos</TabsTrigger>
                    </TabsList>
                    <TabsContent value="general" className="space-y-4 pt-4">
                        <div className="grid gap-2">
                          <Label htmlFor="title">Título del Evento *</Label>
                          <Input 
                            id="title"
                            name="title"
                            placeholder="Ej. Sesión Ordinaria CODISEC"
                            value={formData.title}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label>Fecha *</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="justify-start text-left font-normal"
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {formData.date ? format(formData.date, "dd/MM/yyyy") : "Seleccionar fecha"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={formData.date}
                                  onSelect={(date) => handleSelectChange('date', date)}
                                  initialFocus
                                  locale={es}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="time">Hora *</Label>
                            <Input 
                              id="time"
                              name="time"
                              type="time"
                              value={formData.time}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="location">Ubicación</Label>
                          <Input 
                            id="location"
                            name="location"
                            placeholder="Ej. Sala de Reuniones Municipal"
                            value={formData.location}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="description">Descripción</Label>
                          <Textarea 
                            id="description"
                            name="description"
                            placeholder="Descripción detallada del evento..."
                            value={formData.description}
                            onChange={handleInputChange}
                            rows={3}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="participants">Participantes</Label>
                          <Textarea 
                            id="participants"
                            name="participants"
                            placeholder="Lista de participantes o grupos invitados"
                            value={formData.participants}
                            onChange={handleInputChange}
                            rows={2}
                          />
                        </div>
                      </TabsContent>
                    <TabsContent value="details" className="space-y-4 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="categoria">Categoría de Evento *</Label>
                            <Select 
                              value={formData.categoria} 
                              onValueChange={(value) => handleSelectChange('categoria', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione categoría" />
                              </SelectTrigger>
                              <SelectContent>
                                {categoriasEvento.map((cat) => (
                                  <SelectItem key={cat} value={cat}>
                                    {cat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="subcategoria">Subcategoría *</Label>
                            <Select 
                              value={formData.subcategoria} 
                              onValueChange={(value) => handleSelectChange('subcategoria', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione subcategoría" />
                              </SelectTrigger>
                              <SelectContent>
                                {currentSubcategorias.map((subcat) => (
                                  <SelectItem key={subcat} value={subcat}>
                                    {subcat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="type">Tipo de Evento *</Label>
                          <Select 
                            value={formData.type} 
                            onValueChange={(value) => handleSelectChange('type', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(eventTypes).map(([key, value]) => (
                                <SelectItem key={key} value={key}>
                                  {value.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="modalidad">Modalidad *</Label>
                          <Select 
                            value={formData.modalidad} 
                            onValueChange={(value) => handleSelectChange('modalidad', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione modalidad" />
                            </SelectTrigger>
                            <SelectContent>
                              {modalidadesEvento.map((modalidad) => (
                                <SelectItem key={modalidad} value={modalidad}>
                                  {modalidad}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        {/* Campos adicionales solo para eventos preventivos */}
                        {formData.categoria === 'EVENTOS PREVENTIVOS' && (
                          <>
                            <div className="grid gap-2">
                              <Label htmlFor="problematica">Problemática o temática</Label>
                              <Select 
                                value={formData.problematica} 
                                onValueChange={(value) => handleSelectChange('problematica', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Seleccione problemática" />
                                </SelectTrigger>
                                <SelectContent>
                                  {problematicasEventos.map((prob) => (
                                    <SelectItem key={prob} value={prob}>
                                      {prob}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            
                            {formData.problematica === 'Otra...' && (
                              <div className="grid gap-2">
                                <Label htmlFor="otraProblematica">Especifique problemática</Label>
                                <Input 
                                  id="otraProblematica"
                                  placeholder="Ingrese la problemática específica"
                                  value={otraProblematica}
                                  onChange={(e) => setOtraProblematica(e.target.value)}
                                />
                              </div>
                            )}
                            
                            <div className="grid gap-2">
                              <Label htmlFor="aliado">Aliado</Label>
                              <Select 
                                value={formData.aliado} 
                                onValueChange={(value) => handleSelectChange('aliado', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Seleccione aliado" />
                                </SelectTrigger>
                                <SelectContent>
                                  <ScrollArea className="h-[200px]">
                                    {aliadosEventos.map((aliado) => (
                                      <SelectItem key={aliado} value={aliado}>
                                        {aliado}
                                      </SelectItem>
                                    ))}
                                  </ScrollArea>
                                </SelectContent>
                              </Select>
                            </div>
                          </>
                        )}
                      </TabsContent>
                  </Tabs>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={selectedEvent ? handleUpdateEvent : handleCreateEvent}>
                    {selectedEvent ? 'Guardar Cambios' : 'Crear Evento'}
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}