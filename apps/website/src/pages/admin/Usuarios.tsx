import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Search, Trash2, Edit, UserPlus } from 'lucide-react';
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
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import RootLayout from '@/components/layout/RootLayout';
import { User } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthContext';

// Datos simulados para usuarios
const MOCK_USUARIOS: User[] = [
  {
    id: 'mock-user-id-1',
    email: 'admin@codisec.gob.pe',
    nombre: 'Administrador CODISEC',
    role: 'admin',
    created_at: '2025-01-01T00:00:00.000Z'
  },
  {
    id: 'mock-user-id-2',
    email: 'usuario@codisec.gob.pe',
    nombre: 'Usuario Regular',
    role: 'user',
    created_at: '2025-01-15T00:00:00.000Z'
  },
  {
    id: 'mock-user-id-3',
    email: 'secretaria@codisec.gob.pe',
    nombre: 'Secretaria Técnica',
    role: 'user',
    created_at: '2025-02-10T00:00:00.000Z'
  }
];

export default function Usuarios() {
  const navigate = useNavigate();
  const { userRole, isAdmin } = useAuth();
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    email: '',
    nombre: '',
    password: '',
    role: 'user'
  });

  // Cargar usuarios al iniciar
  useEffect(() => {
    // Verificar si el usuario es administrador
    if (!isAdmin()) {
      toast.error('No tienes permisos para acceder a esta página');
      navigate('/dashboard');
      return;
    }
    
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setIsLoading(true);
      // Simular carga de datos
      setTimeout(() => {
        setUsuarios(MOCK_USUARIOS);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
      toast.error('Error al cargar la lista de usuarios');
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredUsuarios = usuarios.filter((usuario) => {
    const matchesSearch = 
      usuario.nombre?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      usuario.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  const handleCreateUser = async () => {
    try {
      // Validar formulario
      if (!formData.email || !formData.nombre || !formData.password) {
        toast.error('Por favor complete todos los campos obligatorios');
        return;
      }
      
      // Verificar si el correo ya existe
      const existingUser = usuarios.find(u => u.email === formData.email);
      
      if (existingUser) {
        toast.error('Este correo electrónico ya está registrado');
        return;
      }
      
      // Crear usuario simulado
      const newUser: User = {
        id: `mock-user-id-${Date.now()}`,
        email: formData.email,
        nombre: formData.nombre,
        role: formData.role as 'admin' | 'user',
        created_at: new Date().toISOString()
      };
      
      // Añadir a la lista
      setUsuarios(prev => [...prev, newUser]);
      
      toast.success('Usuario creado exitosamente');
      resetForm();
      setIsDialogOpen(false);
    } catch (error: any) {
      console.error('Error al crear usuario:', error);
      toast.error(error.message || 'Error al crear el usuario');
    }
  };

  const handleUpdateUser = async () => {
    try {
      if (!currentUser || !formData.email || !formData.nombre) {
        toast.error('Por favor complete todos los campos obligatorios');
        return;
      }
      
      // Actualizar usuario simulado
      setUsuarios(prev => 
        prev.map(user => 
          user.id === currentUser.id 
            ? { 
                ...user, 
                nombre: formData.nombre, 
                role: formData.role as 'admin' | 'user' 
              } 
            : user
        )
      );
      
      // Si se cambió la contraseña
      if (formData.password) {
        toast.info('Para cambiar la contraseña, el usuario debe usar la función de recuperación de contraseña');
      }
      
      toast.success('Usuario actualizado exitosamente');
      resetForm();
      setIsDialogOpen(false);
    } catch (error: any) {
      console.error('Error al actualizar usuario:', error);
      toast.error(error.message || 'Error al actualizar el usuario');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      if (!window.confirm('¿Está seguro que desea eliminar este usuario?')) {
        return;
      }
      
      // Eliminar usuario simulado
      setUsuarios(prev => prev.filter(user => user.id !== userId));
      
      toast.success('Usuario eliminado exitosamente');
    } catch (error: any) {
      console.error('Error al eliminar usuario:', error);
      toast.error(error.message || 'Error al eliminar el usuario');
    }
  };

  const openEditUserDialog = (user: User) => {
    setCurrentUser(user);
    setFormData({
      email: user.email,
      nombre: user.nombre,
      password: '', // No mostrar contraseña actual
      role: user.role
    });
    setIsDialogOpen(true);
  };

  const openCreateUserDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      email: '',
      nombre: '',
      password: '',
      role: 'user'
    });
    setCurrentUser(null);
  };

  return (
    <RootLayout showSidebar isAuthenticated>
      <div className="p-6">
        <div className="flex flex-col gap-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
          <p className="text-muted-foreground">
            Administre los usuarios que tienen acceso al sistema.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-3/4">
            <div className="relative w-full sm:w-1/2">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar usuarios..."
                className="w-full pl-8"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
          </div>
          
          <Button onClick={openCreateUserDialog} className="gap-2">
            <UserPlus className="h-4 w-4" />
            Nuevo Usuario
          </Button>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Correo Electrónico</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Fecha de Creación</TableHead>
                <TableHead className="w-[80px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Cargando usuarios...
                  </TableCell>
                </TableRow>
              ) : filteredUsuarios.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No se encontraron usuarios
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsuarios.map((usuario) => (
                  <TableRow key={usuario.id}>
                    <TableCell className="font-medium">{usuario.nombre}</TableCell>
                    <TableCell>{usuario.email}</TableCell>
                    <TableCell>
                      <Badge variant={usuario.role === 'admin' ? 'default' : 'outline'}>
                        {usuario.role === 'admin' ? 'Administrador' : 'Usuario'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(usuario.created_at).toLocaleDateString('es-ES')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEditUserDialog(usuario)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteUser(usuario.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Dialog para crear/editar usuario */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>{currentUser ? 'Editar Usuario' : 'Crear Nuevo Usuario'}</DialogTitle>
              <DialogDescription>
                {currentUser 
                  ? 'Modifique los datos del usuario seleccionado.' 
                  : 'Complete el formulario para crear un nuevo usuario.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="nombre">Nombre Completo *</Label>
                  <Input 
                    id="nombre"
                    name="nombre"
                    placeholder="Nombre del usuario"
                    value={formData.nombre}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Rol *</Label>
                  <Select 
                    value={formData.role} 
                    onValueChange={(value) => handleSelectChange('role', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un rol" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">Usuario</SelectItem>
                      <SelectItem value="admin">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="email">Correo Electrónico *</Label>
                <Input 
                  id="email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!!currentUser}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="password">
                  {currentUser ? 'Nueva Contraseña (dejar en blanco para mantener la actual)' : 'Contraseña *'}
                </Label>
                <Input 
                  id="password"
                  name="password"
                  type="password"
                  placeholder={currentUser ? '••••••••' : 'Contraseña'}
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={currentUser ? handleUpdateUser : handleCreateUser}>
                {currentUser ? 'Guardar Cambios' : 'Crear Usuario'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RootLayout>
  );
}