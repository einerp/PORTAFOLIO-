import { Heart, Code2, Github, Linkedin, ArrowUp, FileText } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 section-padding border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">Einer Plaza</span>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Desarrollado con <Heart className="w-3 h-3 text-red-500 fill-red-500" /> por Einer Eduardo Plaza Prasca
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <Link
              to="/cv-admin"
              className="text-muted-foreground hover:text-primary transition-colors"
              title="Gestionar CVs"
            >
              <FileText className="w-4 h-4" />
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-secondary/80 text-muted-foreground hover:text-primary hover:bg-secondary transition-all"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
