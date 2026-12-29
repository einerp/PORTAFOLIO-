import { useInView } from '@/hooks/useInView';
import { ExternalLink, FolderGit2, ShoppingCart, UtensilsCrossed, Image, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'SIGR — Sistema Integral de Gestión de Restaurantes',
    category: 'Aplicación web full-stack',
    description:
      'Sistema con acceso administrativo, punto de venta, inventario, facturación, clientes, contabilidad y reportes. Incluye almacenamiento de imágenes y un pipeline de calidad antes del despliegue.',
    tags: ['Node.js', 'Express', 'JavaScript', 'PostgreSQL', 'Supabase', 'GitHub Actions'],
    image: 'projects/sigr-dashboard.png',
    imageAlt: 'Panel principal del sistema SIGR con indicadores y módulos de gestión',
    demo: 'https://sigr-actualizado.vercel.app',
    demoLabel: 'Ver demostración',
    icon: UtensilsCrossed,
  },
  {
    title: 'Mesa Lista — Restaurante y pipeline CI/CD',
    category: 'Proyecto académico · Gestión del Software',
    description:
      'Aplicación para administrar categorías, productos, ventas e inventario. Incorpora autenticación por usuario, facturación transaccional, comprobantes imprimibles, pruebas automatizadas y validación de staging antes de producción.',
    tags: ['Node.js', 'JavaScript', 'Vite', 'Bootstrap', 'Supabase', 'CI/CD'],
    image: 'projects/mesa-lista-pos.png',
    imageAlt: 'Punto de venta de Mesa Lista con productos y carrito de compra',
    demo: 'projects/mesa-lista-pos.png',
    demoLabel: 'Ver captura completa',
    icon: ShoppingCart,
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
  },
];

export function Projects() {
  const { ref, isInView } = useInView();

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

                <a
                  href={project.demo.startsWith('http') ? project.demo : `${import.meta.env.BASE_URL}${project.demo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary/50 px-5 py-2 text-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors w-fit"
                >
                  {project.demo.startsWith('http') ? <ExternalLink className="w-4 h-4" /> : <Image className="w-4 h-4" />}
                  {project.demoLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
