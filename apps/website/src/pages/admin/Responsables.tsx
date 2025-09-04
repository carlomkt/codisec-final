import { useState } from 'react';
import { PlusCircle, Search, MoreHorizontal, Trash2, Edit, Mail, Phone } from 'lucide-react';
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

// Mock data for responsables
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

export default function Responsables() {
  const [responsables, setResponsables] = useState(initialResponsables);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentResponsable, setCurrentResponsable] = useState<any>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    nombre: '',
    cargo: '',
    entidad: '',
    contacto: '',
    telefono: ''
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

  const filteredResponsables = responsables.filter((responsable) => 
    responsable.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    responsable.cargo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    responsable.entidad.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateResponsable = () => {
    // Validate form
    if (!formData.nombre || !formData.cargo || !formData.entidad) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const newResponsable = {
      id: responsables.length + 1,
      nombre: formData.nombre,
      cargo: formData.cargo,
      entidad: formData.entidad,
      contacto: formData.contacto,
      telefono: formData.telefono
    };

    setResponsables([...responsables, newResponsable]);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Responsable creado exitosamente');
  };

  const handleEditResponsable = (responsable: any) => {
    setCurrentResponsable(responsable);
    setFormData({
      nombre: responsable.nombre,
      cargo: responsable.cargo,
      entidad: responsable.entidad,
      contacto: responsable.contacto,
      telefono: responsable.telefono
    });
    setIsDialogOpen(true);
  };

  const handleUpdateResponsable = () => {
    // Validate form
    if (!formData.nombre || !formData.cargo || !formData.entidad) {
      toast.error('Por favor complete los campos obligatorios');
      return;
    }

    const updatedResponsables = responsables.map(responsable => {
      if (responsable.id === currentResponsable.id) {
        return {
          ...responsable,
          nombre: formData.nombre,
          cargo: formData.cargo,
          entidad: formData.entidad,
          contacto: formData.contacto,
          telefono: formData.telefono
        };
      }
      return responsable;
    });

    setResponsables(updatedResponsables);
    resetForm();
    setIsDialogOpen(false);
    toast.success('Responsable actualizado exitosamente');
  };

  const handleDeleteResponsable = (id: number) => {
    const updatedResponsables = responsables.filter(responsable => responsable.id !== id);
    setResponsables(updatedResponsables);
    toast.success('Responsable eliminado exitosamente');
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      cargo: '',
      entidad: '',
      contacto: '',
      telefono: ''
    });
    setCurrentResponsable(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Responsables</h1>
          <p className="text-muted-foreground">
            Administre los responsables de las actividades y eventos del CODISEC.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar responsables..."
              className="w-full pl-8"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          
          <Button onClick={openCreateDialog} className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Nuevo Responsable
          </Button>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Cargo / Entidad</TableHead>
                <TableHead className="hidden md:table-cell">Contacto</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResponsables.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No se encontraron responsables
                  </TableCell>
                </TableRow>
              ) : (
                filteredResponsables.map((responsable) => (
                  <TableRow key={responsable.id}>
                    <TableCell className="font-medium">{responsable.nombre}</TableCell>
                    <TableCell>
                      <div>{responsable.cargo}</div>
                      <div className="text-muted-foreground text-sm">{responsable.entidad}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {responsable.contacto && (
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{responsable.contacto}</span>
                        </div>
                      )}
                      {responsable.telefono && (
                        <div className="flex items-center gap-1 mt-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{responsable.telefono}</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditResponsable(responsable)} className="gap-2">
                            <Edit className="h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteResponsable(responsable.id)} className="gap-2 text-destructive focus:text-destructive">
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
              <DialogTitle>{currentResponsable ? 'Editar Responsable' : 'Crear Nuevo Responsable'}</DialogTitle>
              <DialogDescription>
                {currentResponsable 
                  ? 'Modifique los datos del responsable seleccionado.' 
                  : 'Complete el formulario para añadir un nuevo responsable.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre Completo *</Label>
                <Input 
                  id="nombre"
                  name="nombre"
                  placeholder="Ej. Carlos Martínez"
                  value={formData.nombre}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cargo">Cargo *</Label>
                <Input 
                  id="cargo"
                  name="cargo"
                  placeholder="Ej. Comisario Distrital"
                  value={formData.cargo}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="entidad">Entidad *</Label>
                <Input 
                  id="entidad"
                  name="entidad"
                  placeholder="Ej. Comisaría Distrital"
                  value={formData.entidad}
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="contacto">Correo Electrónico</Label>
                  <Input 
                    id="contacto"
                    name="contacto"
                    type="email"
                    placeholder="Ej. email@dominio.com"
                    value={formData.contacto}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input 
                    id="telefono"
                    name="telefono"
                    placeholder="Ej. 987654321"
                    value={formData.telefono}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={currentResponsable ? handleUpdateResponsable : handleCreateResponsable}>
                {currentResponsable ? 'Guardar Cambios' : 'Crear Responsable'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}