import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background py-8">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2">
              <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
                <div className="text-primary-foreground font-bold">CT</div>
              </div>
              <div className="font-bold text-foreground">CODISEC TOTAL</div>
            </div>
            <p className="mt-2 text-muted-foreground text-sm">
              Planificación y Gestión Integral para la Seguridad Ciudadana
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center">
            <div className="flex gap-6">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Inicio
              </Link>
              <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">
                Acceder
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {currentYear} CODISEC TOTAL. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}