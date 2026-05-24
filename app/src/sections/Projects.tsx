import { useInView } from '@/hooks/useInView';
import { ExternalLink, Github, FolderGit2, Code2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'Plataforma de comercio electrónico completa con gestión de productos, carrito de compras, pagos integrados y panel de administración.',
    tags: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Node.js'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    icon: Code2,
  },
  {
    title: 'Task Manager App',
    description:
      'Aplicación de gestión de tareas con funcionalidades de CRUD, categorización, filtros avanzados y almacenamiento en base de datos.',
    tags: ['Flutter', 'Dart', 'SQL', 'REST API'],
    github: 'https://github.com',
    demo: null,
    icon: FolderGit2,
  },
  {
    title: 'Weather Dashboard',
    description:
      'Dashboard meteorológico que consume APIs externas para mostrar pronósticos detallados con visualizaciones interactivas.',
    tags: ['JavaScript', 'APIs', 'CSS3', 'Responsive'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    icon: ExternalLink,
  },
  {
    title: 'ML Image Classifier',
    description:
      'Modelo de Machine Learning para clasificación de imágenes usando redes neuronales convolucionales con alta precisión.',
    tags: ['Python', 'TensorFlow', 'Machine Learning', 'AWS'],
    github: 'https://github.com',
    demo: null,
    icon: Github,
  },
  {
    title: 'Cloud Infrastructure',
    description:
      'Infraestructura como código desplegada en AWS con servicios serverless, bases de datos RDS y almacenamiento S3.',
    tags: ['AWS', 'Serverless', 'GitHub Actions', 'CI/CD'],
    github: 'https://github.com',
    demo: null,
    icon: Code2,
  },
  {
    title: 'Portfolio Website',
    description:
      'Portafolio profesional responsive con animaciones modernas, diseño atractivo y optimizado para rendimiento.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    icon: ExternalLink,
  },
];

export function Projects() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="proyectos"
      className="relative py-20 lg:py-32 section-padding"
    >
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
            Mis <span className="gradient-text">proyectos</span> destacados
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Una selección de proyectos que demuestran mis habilidades en diferentes
            tecnologías y dominios del desarrollo de software.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 flex flex-col ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <project.icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-secondary/80 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
