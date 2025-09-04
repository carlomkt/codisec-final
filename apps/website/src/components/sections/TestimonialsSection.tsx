import { motion } from 'framer-motion';
import { MessageSquareQuote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    quote: "CODISEC TOTAL ha revolucionado la forma en que planificamos. Ahora tenemos una visión clara de nuestros objetivos y podemos seguir el progreso de cada actividad sin perdernos en hojas de cálculo.",
    author: "Ana Torres",
    role: "Secretaria Técnica del CODISEC \"Amanecer\"",
    initials: "AT"
  },
  {
    quote: "La función de consolidación nos ahorra días de trabajo cada trimestre. Generar reportes de avance nunca ha sido tan fácil y preciso.",
    author: "Carlos Mendoza",
    role: "Jefe de Operaciones",
    initials: "CM"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <MessageSquareQuote className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Testimonios</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Lo que dicen nuestros <span className="text-gradient">usuarios</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubra cómo CODISEC TOTAL está transformando la gestión de la seguridad ciudadana en todo el país.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-6">
                  <div className="flex flex-col h-full">
                    <div className="mb-6">
                      <div className="text-primary mb-4">
                        <MessageSquareQuote className="h-6 w-6" />
                      </div>
                      <p className="text-card-foreground text-lg italic">"{testimonial.quote}"</p>
                    </div>
                    
                    <div className="mt-auto flex items-center">
                      <Avatar className="h-12 w-12 mr-4 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-card-foreground font-semibold">{testimonial.author}</p>
                        <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}