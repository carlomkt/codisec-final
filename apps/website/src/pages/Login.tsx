import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Shield } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import RootLayout from '@/components/layout/RootLayout';
import { toast } from 'sonner';
import { useAuth } from '@/lib/AuthContext';
import { logUserActivity } from '@/lib/supabase';

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!email || !password) {
      setError('Por favor ingrese su correo y contraseña');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Intentar iniciar sesión
      const { error } = await signIn(email, password);
      
      if (error) {
        setError('Credenciales incorrectas. Por favor intente nuevamente.');
        setIsLoading(false);
        return;
      }
      
      // Registrar la actividad
      await logUserActivity('login', { method: 'email' });
      
      // Redirigir al dashboard
      toast.success('Inicio de sesión exitoso');
      navigate('/dashboard');
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      setError('Ocurrió un error al intentar iniciar sesión. Por favor intente nuevamente.');
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    
    try {
      // En modo demo, simplemente registramos la actividad sin autenticar
      await logUserActivity('login', { method: 'demo' });
      
      // Redirigir al dashboard
      setTimeout(() => {
        toast.success('Modo demostración activado');
        navigate('/dashboard');
      }, 500);
    } catch (err) {
      console.error('Error al iniciar modo demo:', err);
      setIsLoading(false);
    }
  };

  return (
    <RootLayout>
      <div className="min-h-screen py-12 flex items-center justify-center px-4 relative">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md z-10"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-primary rounded-2xl p-4 shadow-lg">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          
          <Card className="border-border">
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-2xl">Acceder a CODISEC TOTAL</CardTitle>
              <CardDescription>
                Ingrese sus credenciales para continuar
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="grid gap-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nombre@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Contraseña</Label>
                      <Link to="/reset-password" className="text-sm text-primary hover:underline">
                        ¿Olvidó su contraseña?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? 'Cargando...' : 'Iniciar Sesión'}
                  </Button>
                </div>
              </form>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    O continúe con
                  </span>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                onClick={handleDemoLogin}
                disabled={isLoading}
                className="gap-2"
              >
                Saltar Inicio de Sesión (Modo Demo)
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Alert variant="default" className="bg-primary/5 border-primary/20">
                <AlertCircle className="h-4 w-4 text-primary" />
                <AlertDescription className="text-sm text-muted-foreground">
                  Use el modo demo para explorar todas las funcionalidades sin necesidad de crear una cuenta.
                </AlertDescription>
              </Alert>
            </CardContent>
            <CardFooter className="flex flex-col">
              <p className="text-center text-sm text-muted-foreground mt-2">
                Al continuar, acepta nuestros{' '}
                <Link to="/terminos" className="text-primary hover:underline">
                  términos de servicio
                </Link>{' '}
                y{' '}
                <Link to="/privacidad" className="text-primary hover:underline">
                  políticas de privacidad
                </Link>
              </p>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </RootLayout>
  );
}