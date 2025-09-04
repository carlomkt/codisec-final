import { useState } from 'react';
import { PlusCircle, Search, MoreHorizontal, Trash2, Edit, Calendar, ArrowUpDown, BarChart, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';

// Mock data for trimestres
const initialTrimestres = [
  { 
    id: 1, 
    nombre: 'Trimestre I - 2025', 
    fechaInicio: new Date(2025, 0, 1),
    fechaFin: new Date(2025, 2, 31),
    estado: 'Completado',
    avance: 92
  },
  { 
    id: 2, 
    nombre: 'Trimestre II - 2025', 
    fechaInicio: new Date(2025, 3, 1),
    fechaFin: new Date(2025, 5, 30),
    estado: 'Completado',
    avance: 85
  },
  { 
    id: 3, 
    nombre: 'Trimestre III - 2025', 
    fechaInicio: new Date(2025, 6, 1),
    fechaFin: new Date(2025, 8, 30),
    estado: 'En Curso',
    avance: 68
  },
  { 
    id: 4, 
    nombre: 'Trimestre IV - 2025', 
    fechaInicio: new Date(2025, 9, 1),
    fechaFin: new Date(2025, 11, 31),
    estado: 'Pendiente',
    avance: 0
  },
];

export default function Trimestres() {
  const [trimestres, setTrimestres] = useState(initialTrimestres);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEstadoDialogOpen, setIsEstadoDialogOpen] = useState(false);
  const [currentTrimestre, setCurrentTrimestre] = useState<any>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredTrimestres = trimestres.filter((trimestre) => 
    trimestre.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateTrimestre = () => {
    // Validate form
    if (!formData.nombre || !formData.fechaInicio || !formData.fechaFin) {
      toast.error('Por favor complete todos los campos');
      return;
    }

    const fechaInicio = new Date(formData.fechaInicio);
    const fechaFin = new Date(formData.fechaFin);

    if (fechaFin <= fechaInicio) {
      toast.error('La fecha de fin debe ser posterior a la fecha de inicio');
      return;
    }

    const newTrimestre = {
      id: trimestres.length + 1,
      nombre: formData.nombre,
      fechaInicio,
      fechaFin,
      estado: 'Pendiente',
      avance: 0
    };

    setTrimestres([...trimestres, newTrimestre]);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Trimestre creado exitosamente');
  };

  const handleEditTrimestre = (trimestre: any) => {
    setCurrentTrimestre(trimestre);
    setFormData({
      nombre: trimestre.nombre,
      fechaInicio: format(trimestre.fechaInicio, 'yyyy-MM-dd'),
      fechaFin: format(trimestre.fechaFin, 'yyyy-MM-dd'),
    });
    setIsDialogOpen(true);
  };

  const handleUpdateTrimestre = () => {
    // Validate form
    if (!formData.nombre || !formData.fechaInicio || !formData.fechaFin) {
      toast.error('Por favor complete todos los campos');
      return;
    }

    const fechaInicio = new Date(formData.fechaInicio);
    const fechaFin = new Date(formData.fechaFin);

    if (fechaFin <= fechaInicio) {
      toast.error('La fecha de fin debe ser posterior a la fecha de inicio');
      return;
    }

    const updatedTrimestres = trimestres.map(trimestre => {
      if (trimestre.id === currentTrimestre.id) {
        return {
          ...trimestre,
          nombre: formData.nombre,
          fechaInicio,
          fechaFin
        };
      }
      return trimestre;
    });

    setTrimestres(updatedTrimestres);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Trimestre actualizado exitosamente');
  };

  const handleEditEstado = (trimestre: any) => {
    setCurrentTrimestre(trimestre);
    setIsEstadoDialogOpen(true);
  };

  const handleUpdateEstado = (estado: string) => {
    const updatedTrimestres = trimestres.map(trimestre => {
      if (trimestre.id === currentTrimestre.id) {
        return {
          ...trimestre,
          estado,
          // Si el estado es Completado, establecer avance a 100%
          // Si el estado es Pendiente, establecer avance a 0%
          avance: estado === 'Completado' ? 100 : (estado === 'Pendiente' ? 0 : trimestre.avance)
        };
      }
      return trimestre;
    });

    setTrimestres(updatedTrimestres);
    setIsEstadoDialogOpen(false);
    toast.success('Estado del trimestre actualizado exitosamente');
  };

  const handleDeleteTrimestre = (id: number) => {
    const trimestreToDelete = trimestres.find(t => t.id === id);
    if (trimestreToDelete?.estado === 'En Curso') {
      toast.error('No se puede eliminar un trimestre en curso');
      return;
    }
    
    const updatedTrimestres = trimestres.filter(trimestre => trimestre.id !== id);
    setTrimestres(updatedTrimestres);
    toast.success('Trimestre eliminado exitosamente');
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      fechaInicio: '',
      fechaFin: '',
    });
    setCurrentTrimestre(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'En Curso':
        return (
          <div className="flex items-center gap-1.5">
            <Badge className="bg-blue-500">En Curso</Badge>
          </div>
        );
      case 'Completado':
        return (
          <div className="flex items-center gap-1.5">
            <Badge variant="outline" className="border-green-500 text-green-600">Completado</Badge>
          </div>
        );
      case 'Pendiente':
        return (
          <div className="flex items-center gap-1.5">
            <Badge variant="outline">Pendiente</Badge>
          </div>
        );
      default:
        return <Badge variant="outline">{estado}</Badge>;
    }
  };

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'Completado':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'En Curso':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'Pendiente':
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />;
      default:
        return null;
    }
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Trimestres</h1>
          <p className="text-muted-foreground">
            Administre los períodos trimestrales para la planificación y seguimiento de actividades.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar trimestres..."
              className="w-full pl-8"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          
          <Button onClick={openCreateDialog} className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Nuevo Trimestre
          </Button>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Fecha de Inicio</TableHead>
                <TableHead>Fecha de Fin</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="text-center">Avance</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrimestres.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No se encontraron trimestres
                  </TableCell>
                </TableRow>
              ) : (
                filteredTrimestres.map((trimestre) => (
                  <TableRow key={trimestre.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {trimestre.nombre}
                      </div>
                    </TableCell>
                    <TableCell>
                      {format(trimestre.fechaInicio, "dd 'de' MMMM, yyyy", { locale: es })}
                    </TableCell>
                    <TableCell>
                      {format(trimestre.fechaFin, "dd 'de' MMMM, yyyy", { locale: es })}
                    </TableCell>
                    <TableCell className="text-center">
                      {getEstadoBadge(trimestre.estado)}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center items-center gap-2">
                        <div className="bg-muted w-16 h-2 rounded-full">
                          <div 
                            className={`h-2 rounded-full ${
                              trimestre.avance >= 80 ? 'bg-green-500' :
                              trimestre.avance >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${trimestre.avance}%` }}
                          ></div>
                        </div>
                        <span className="text-sm">{trimestre.avance}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditTrimestre(trimestre)} className="gap-2">
                            <Edit className="h-4 w-4" />
                            Editar Trimestre
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditEstado(trimestre)} className="gap-2">
                            <Clock className="h-4 w-4" />
                            Cambiar Estado
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild className="gap-2">
                            <Link to="/consolidacion">
                              <BarChart className="h-4 w-4" />
                              Ver Consolidación
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDeleteTrimestre(trimestre.id)} 
                            className="gap-2 text-destructive focus:text-destructive"
                            disabled={trimestre.estado === 'En Curso'}
                          >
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

        {/* Dialog para crear/editar trimestre */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>{currentTrimestre ? 'Editar Trimestre' : 'Crear Nuevo Trimestre'}</DialogTitle>
              <DialogDescription>
                {currentTrimestre 
                  ? 'Modifique los datos del trimestre seleccionado.' 
                  : 'Complete el formulario para añadir un nuevo período trimestral.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre del Trimestre *</Label>
                <Input 
                  id="nombre"
                  name="nombre"
                  placeholder="Ej. Trimestre I - 2025"
                  value={formData.nombre}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="fechaInicio">Fecha de Inicio *</Label>
                  <Input 
                    id="fechaInicio"
                    name="fechaInicio"
                    type="date"
                    value={formData.fechaInicio}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="fechaFin">Fecha de Fin *</Label>
                  <Input 
                    id="fechaFin"
                    name="fechaFin"
                    type="date"
                    value={formData.fechaFin}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={currentTrimestre ? handleUpdateTrimestre : handleCreateTrimestre}>
                {currentTrimestre ? 'Guardar Cambios' : 'Crear Trimestre'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog para cambiar estado */}
        <Dialog open={isEstadoDialogOpen} onOpenChange={setIsEstadoDialogOpen}>
          <DialogContent className="sm:max-w-[450px]">
            <DialogHeader>
              <DialogTitle>Cambiar Estado del Trimestre</DialogTitle>
              <DialogDescription>
                Seleccione el nuevo estado para {currentTrimestre?.nombre}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                onClick={() => handleUpdateEstado('Pendiente')}
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-muted-foreground" />
                  <div className="text-left">
                    <div className="font-medium">Pendiente</div>
                    <div className="text-sm text-muted-foreground">El trimestre aún no ha iniciado</div>
                  </div>
                </div>
              </Button>
              
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                onClick={() => handleUpdateEstado('En Curso')}
              >
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <div className="text-left">
                    <div className="font-medium">En Curso</div>
                    <div className="text-sm text-muted-foreground">El trimestre está actualmente activo</div>
                  </div>
                </div>
              </Button>
              
              <Button
                variant="outline"
                className="justify-start h-auto py-3"
                onClick={() => handleUpdateEstado('Completado')}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div className="text-left">
                    <div className="font-medium">Completado</div>
                    <div className="text-sm text-muted-foreground">El trimestre ha finalizado</div>
                  </div>
                </div>
              </Button>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEstadoDialogOpen(false)}>
                Cancelar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}