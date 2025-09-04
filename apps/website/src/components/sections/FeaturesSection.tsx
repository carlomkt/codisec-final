import { motion } from 'framer-motion';
import { Calendar, CheckCircle, ClipboardList, LineChart, Settings } from 'lucide-react';

const features = [
  {
    icon: <ClipboardList className="h-6 w-6" />,
    title: 'Planificación Estratégica Centralizada',
    description: 'Define tus objetivos, líneas de acción y actividades trimestrales en un entorno estructurado. Asigna responsables y metas claras para un seguimiento sin esfuerzo.'
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: 'Agenda y Eventos Unificados',
    description: 'Gestiona todas tus reuniones, sesiones ordinarias y consultas públicas desde un calendario interactivo. Adjunta documentos y registra la asistencia de los participantes.'
  },
  {
    icon: <LineChart className="h-6 w-6" />,
    title: 'Seguimiento y Consolidación en Tiempo Real',
    description: 'Registra el avance de tus actividades planificadas versus las ejecutadas cada trimestre. Visualiza el porcentaje de cumplimiento al instante.'
  },
  {
    icon: <Settings className="h-6 w-6" />,
    title: 'Administración Sencilla de Catálogos',
    description: 'Mantén la consistencia de tus datos gestionando de forma centralizada los distritos, responsables y participantes.'
  }
];

export default function FeaturesSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Características Principales</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Todo lo que necesita para una <span className="text-gradient">gestión efectiva</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            CODISEC TOTAL integra todas las herramientas necesarias para la planificación y seguimiento de actividades de seguridad ciudadana.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              variants={item}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}