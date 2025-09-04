import { useState } from 'react';
import { PlusCircle, Search, MoreHorizontal, Trash2, Edit, MapPin } from 'lucide-react';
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
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import { Badge } from '@/components/ui/badge';

// Mock data for distritos
const initialDistritos = [
  { 
    id: 1, 
    nombre: 'San Isidro', 
    provincia: 'Lima',
    region: 'Lima',
    poblacion: 65854,
    activo: true
  },
  { 
    id: 2, 
    nombre: 'Miraflores', 
    provincia: 'Lima',
    region: 'Lima',
    poblacion: 99337,
    activo: true
  },
  { 
    id: 3, 
    nombre: 'Surco', 
    provincia: 'Lima',
    region: 'Lima',
    poblacion: 329152,
    activo: true
  },
  { 
    id: 4, 
    nombre: 'La Molina', 
    provincia: 'Lima',
    region: 'Lima',
    poblacion: 140679,
    activo: true
  },
  { 
    id: 5, 
    nombre: 'San Borja', 
    provincia: 'Lima',
    region: 'Lima',
    poblacion: 113247,
    activo: false
  },
];

export default function Distritos() {
  const [distritos, setDistritos] = useState(initialDistritos);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentDistrito, setCurrentDistrito] = useState<any>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    nombre: '',
    provincia: '',
    region: '',
    poblacion: '',
    activo: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.checked
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredDistritos = distritos.filter((distrito) => 
    distrito.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    distrito.provincia.toLowerCase().includes(searchQuery.toLowerCase()) ||
    distrito.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateDistrito = () => {
    // Validate form
    if (!formData.nombre || !formData.provincia || !formData.region) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const newDistrito = {
      id: distritos.length + 1,
      nombre: formData.nombre,
      provincia: formData.provincia,
      region: formData.region,
      poblacion: parseInt(formData.poblacion) || 0,
      activo: formData.activo
    };

    setDistritos([...distritos, newDistrito]);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Distrito creado exitosamente');
  };

  const handleEditDistrito = (distrito: any) => {
    setCurrentDistrito(distrito);
    setFormData({
      nombre: distrito.nombre,
      provincia: distrito.provincia,
      region: distrito.region,
      poblacion: distrito.poblacion.toString(),
      activo: distrito.activo
    });
    setIsDialogOpen(true);
  };

  const handleUpdateDistrito = () => {
    // Validate form
    if (!formData.nombre || !formData.provincia || !formData.region) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const updatedDistritos = distritos.map(distrito => {
      if (distrito.id === currentDistrito.id) {
        return {
          ...distrito,
          nombre: formData.nombre,
          provincia: formData.provincia,
          region: formData.region,
          poblacion: parseInt(formData.poblacion) || 0,
          activo: formData.activo
        };
      }
      return distrito;
    });

    setDistritos(updatedDistritos);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Distrito actualizado exitosamente');
  };

  const handleDeleteDistrito = (id: number) => {
    const updatedDistritos = distritos.filter(distrito => distrito.id !== id);
    setDistritos(updatedDistritos);
    toast.success('Distrito eliminado exitosamente');
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      provincia: '',
      region: '',
      poblacion: '',
      activo: true
    });
    setCurrentDistrito(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Distritos</h1>
          <p className="text-muted-foreground">
            Administre los distritos para el sistema CODISEC TOTAL.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar distritos..."
              className="w-full pl-8"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          
          <Button onClick={openCreateDialog} className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Nuevo Distrito
          </Button>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Provincia / Región</TableHead>
                <TableHead className="hidden md:table-cell text-right">Población</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDistritos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No se encontraron distritos
                  </TableCell>
                </TableRow>
              ) : (
                filteredDistritos.map((distrito) => (
                  <TableRow key={distrito.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        {distrito.nombre}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>{distrito.provincia}</div>
                      <div className="text-muted-foreground text-sm">{distrito.region}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-right">
                      {distrito.poblacion.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={distrito.activo ? "default" : "outline"}>
                        {distrito.activo ? "Activo" : "Inactivo"}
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
                          <DropdownMenuItem onClick={() => handleEditDistrito(distrito)} className="gap-2">
                            <Edit className="h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteDistrito(distrito.id)} className="gap-2 text-destructive focus:text-destructive">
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

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>{currentDistrito ? 'Editar Distrito' : 'Crear Nuevo Distrito'}</DialogTitle>
              <DialogDescription>
                {currentDistrito 
                  ? 'Modifique los datos del distrito seleccionado.' 
                  : 'Complete el formulario para añadir un nuevo distrito.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre del Distrito *</Label>
                <Input 
                  id="nombre"
                  name="nombre"
                  placeholder="Ej. San Isidro"
                  value={formData.nombre}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="provincia">Provincia *</Label>
                  <Input 
                    id="provincia"
                    name="provincia"
                    placeholder="Ej. Lima"
                    value={formData.provincia}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="region">Región *</Label>
                  <Input 
                    id="region"
                    name="region"
                    placeholder="Ej. Lima"
                    value={formData.region}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="poblacion">Población</Label>
                  <Input 
                    id="poblacion"
                    name="poblacion"
                    type="number"
                    placeholder="Ej. 65000"
                    value={formData.poblacion}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="flex items-center gap-2 mt-8">
                  <input
                    type="checkbox"
                    id="activo"
                    name="activo"
                    checked={formData.activo}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <Label htmlFor="activo">Distrito Activo</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={currentDistrito ? handleUpdateDistrito : handleCreateDistrito}>
                {currentDistrito ? 'Guardar Cambios' : 'Crear Distrito'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}