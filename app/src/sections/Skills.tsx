import { useInView } from '@/hooks/useInView';
import { FileCode2, Server, Database, GitBranch, ShieldCheck, Cloud } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    title: 'Frontend',
    icon: FileCode2,
    skills: ['JavaScript', 'React', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express', 'APIs REST', 'Arquitectura full-stack'],
  },
  {
    title: 'Bases de datos',
    icon: Database,
    skills: ['SQL', 'PostgreSQL', 'Supabase', 'Transacciones', 'Row Level Security'],
  },
  {
    title: 'Seguridad',
    icon: ShieldCheck,
    skills: ['Autenticación', 'Bcrypt', 'Sesiones HttpOnly', 'Control de acceso'],
  },
  {
    title: 'Calidad y DevOps',
    icon: GitBranch,
    skills: ['Git', 'GitHub Actions', 'CI/CD', 'Pruebas automatizadas', 'Cobertura'],
  },
  {
    title: 'Despliegue',
    icon: Cloud,
    skills: ['Vercel', 'GitHub Pages', 'Variables de entorno', 'Smoke tests'],
  },
];

export function Skills() {
  const { ref, isInView } = useInView();

  return (
    <section id="habilidades" className="relative py-20 lg:py-32 section-padding">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <FileCode2 className="w-4 h-4" />
            Habilidades
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tecnologías <span className="gradient-text">aplicadas en proyectos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Herramientas y prácticas utilizadas en los sistemas presentados en este portafolio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <article
              key={category.title}
              className={`glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${categoryIndex * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary/80 px-3 py-1 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
