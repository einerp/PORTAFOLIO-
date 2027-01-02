import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { ExternalLink, FolderGit2, ShoppingCart, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ProjectGalleryItem {
  src: string;
  label: string;
  isMobile?: boolean;
}

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  demo: string;
  demoLabel: string;
  icon: typeof ShoppingCart;
  gallery: ProjectGalleryItem[];
}

const projects: ProjectItem[] = [
  {
    title: 'Mesa Lista — Sistema de Restaurante Web & Móvil',
    category: 'Plataforma multiplataforma · Web + Android',
    description:
      'Sistema integral para restaurantes con punto de venta (POS), tirilla térmica 58/80 mm, mesas, comandas en tiempo real, monitor de cocina (KDS), meseros, comisiones, contabilidad con impuestos por pagar, antifraude por SMS para transferencias y reportes. Incluye app móvil Flutter conectada a Supabase Realtime con pagos Wompi y ePayco.',
    tags: ['JavaScript', 'Vite', 'Bootstrap', 'Flutter', 'Supabase Realtime', 'CI/CD'],
    image: 'projects/mesa-lista-platform.png',
    imageAlt: 'Mesa Lista en versión Web y App móvil Android Flutter funcionando en tiempo real',
    demo: 'https://aa-2-pipeline-sistema-restaurante.vercel.app',
    demoLabel: 'Ver demostración',
    icon: ShoppingCart,
    gallery: [
      { src: 'projects/mesa-lista-platform.png', label: 'Plataforma integrada Web + App móvil Android' },
      { src: 'projects/mesa-lista-web-resumen.jpg', label: 'Web — Panel Resumen en vivo (Realtime)' },
      { src: 'projects/mesa-lista-pos.png', label: 'Web — Punto de Venta (POS)' },
      { src: 'projects/mesa-lista-factura.png', label: 'Web — Tirilla POS 58/80 mm y WhatsApp' },
      { src: 'projects/mesa-lista-app-mesas.jpg', label: 'App Android (Flutter) — Gestión de Mesas', isMobile: true },
      { src: 'projects/mesa-lista-app-comandas.jpg', label: 'App Android (Flutter) — Comandas en tiempo real', isMobile: true },
    ],
  },
  {
    title: 'TechStore — E-Commerce Web & App Admin Móvil',
    category: 'Plataforma multiplataforma · Web + Android',
    description:
      'Tienda tecnológica en línea con catálogo en tiempo real, pasarela de pagos ePayco, rastreo visual de pedidos, reseñas, favoritos y facturación tipo tirilla POS. Incluye app móvil Flutter para control de inventario, despachos y facturas con actualizaciones OTA vía Shorebird y pipeline CI/CD de seguridad.',
    tags: ['JavaScript', 'Flutter', 'Firebase', 'Firestore', 'Shorebird OTA', 'ePayco', 'GitHub Actions'],
    image: 'projects/techstore-platform.jpg',
    imageAlt: 'Tienda web TechStore y aplicación móvil administrativa Flutter con inventario y tirilla POS',
    demo: 'https://tienda-virtual-381b0.web.app',
    demoLabel: 'Ver demostración',
    icon: Smartphone,
    gallery: [
      { src: 'projects/techstore-platform.jpg', label: 'Plataforma integrada Web + App móvil Android' },
      { src: 'projects/techstore-app-login.jpg', label: 'App Android (Flutter) — Inicio de Sesión Admin', isMobile: true },
      { src: 'projects/techstore-app-dashboard.jpg', label: 'App Android (Flutter) — Dashboard, Facturas y Stock Bajo', isMobile: true },
      { src: 'projects/techstore-app-productos.jpg', label: 'App Android (Flutter) — Catálogo de Productos', isMobile: true },
      { src: 'projects/techstore-app-inventario.jpg', label: 'App Android (Flutter) — Control de Inventario en tiempo real', isMobile: true },
      { src: 'projects/techstore-app-pedidos.jpg', label: 'App Android (Flutter) — Control de Pedidos y Factura', isMobile: true },
    ],
  },
];

export function Projects() {
  const { ref, isInView } = useInView();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="proyectos" className="relative py-20 lg:py-32 section-padding">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <FolderGit2 className="w-4 h-4" />
            Proyectos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Proyectos <span className="gradient-text">demostrables</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sistemas reales con funcionalidades, arquitectura y evidencias de calidad.
            Se presenta el resultado profesional sin publicar enlaces al código fuente.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group glass-card rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-500 flex flex-col ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <div className="p-6 lg:p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
                    <project.icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-primary">{project.category}</p>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary/80 text-muted-foreground text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/50 px-5 py-2 text-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors w-fit"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {project.demoLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-secondary/60 px-4 py-2 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors w-fit"
                  >
                    <Smartphone className="w-4 h-4 text-primary" />
                    Capturas Web y App
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(selectedProject)} onOpenChange={(open) => { if (!open) setSelectedProject(null); }}>
        <DialogContent className="sm:max-w-4xl max-h-[88vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  Capturas reales de la plataforma Web y la aplicación móvil Android (Flutter).
                </DialogDescription>
              </DialogHeader>
              <div className="grid sm:grid-cols-2 gap-4 mt-2">
                {selectedProject.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="rounded-xl border border-border bg-secondary/30 p-3 flex flex-col gap-2"
                  >
                    <div className="rounded-lg overflow-hidden bg-background flex items-center justify-center">
                      <img
                        src={`${import.meta.env.BASE_URL}${item.src}`}
                        alt={item.label}
                        className={item.isMobile ? 'max-h-[420px] w-auto object-contain mx-auto' : 'w-full h-auto object-cover'}
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="text-xs font-medium text-muted-foreground text-center">
                      {item.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
