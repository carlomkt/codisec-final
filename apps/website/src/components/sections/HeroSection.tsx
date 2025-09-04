import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Calendar, ChartBar } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-background to-primary/5">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Shield className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Seguridad Ciudadana</span>
            </div>

            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Transformando la <span className="text-gradient">Gestión</span> de la Seguridad Ciudadana
            </motion.h1>

            <motion.p 
              className="text-xl text-muted-foreground mb-8 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              La herramienta definitiva para la planificación, seguimiento y consolidación de las actividades de su CODISEC. Todo en un solo lugar.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button size="lg" asChild>
                <Link to="/login" className="gap-2">
                  Acceder al Sistema
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#features">Conocer Más</a>
              </Button>
            </motion.div>
          </div>

          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl transform rotate-6 scale-105 blur-sm" />
              <div className="bg-card border border-border shadow-lg rounded-2xl p-6 relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium">Panel de Control</h3>
                  <div className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                    En Tiempo Real
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-background p-4 rounded-lg border border-border">
                    <div className="flex items-center mb-2">
                      <Calendar className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm font-medium">Eventos</span>
                    </div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-muted-foreground">Este mes</p>
                  </div>
                  <div className="bg-background p-4 rounded-lg border border-border">
                    <div className="flex items-center mb-2">
                      <ChartBar className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm font-medium">Actividades</span>
                    </div>
                    <p className="text-2xl font-bold">48</p>
                    <p className="text-xs text-muted-foreground">Planificadas</p>
                  </div>
                </div>
                
                <div className="bg-background p-4 rounded-lg border border-border mb-4">
                  <h4 className="text-sm font-medium mb-3">Avance General</h4>
                  <div className="w-full bg-muted rounded-full h-3 mb-2">
                    <div className="bg-gradient-to-r from-primary/80 to-primary h-3 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Trimestre Actual</span>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <Button variant="ghost" size="sm" className="text-primary">
                    Ver Detalles
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}