import { useInView } from '@/hooks/useInView';
import { Award, GraduationCap, Trophy, Star } from 'lucide-react';

const certifications = [
  {
    title: 'HTML5 & CSS3',
    institution: 'Certificación Web',
    year: '2023',
    description: 'Dominio completo de maquetación web semántica, diseño responsive, flexbox, grid y animaciones CSS modernas.',
    icon: Award,
  },
  {
    title: 'JavaScript',
    institution: 'Certificación JavaScript',
    year: '2023',
    description: 'Programación funcional y orientada a objetos, manipulación del DOM, asincronía, ES6+ y APIs del navegador.',
    icon: Star,
  },
  {
    title: 'SQL & Bases de Datos',
    institution: 'Certificación Databases',
    year: '2023',
    description: 'Diseño de esquemas relacionales, consultas complejas, optimización de queries y normalización de datos.',
    icon: GraduationCap,
  },
  {
    title: 'Programación de Algoritmos',
    institution: 'Certificación Algoritmos',
    year: '2023',
    description: 'Análisis de complejidad, estructuras de datos, algoritmos de ordenamiento, búsqueda y optimización.',
    icon: Trophy,
  },
  {
    title: 'Git & GitHub',
    institution: 'Certificación DevOps',
    year: '2023',
    description: 'Control de versiones distribuido, branching strategies, pull requests, colaboración y CI/CD básico.',
    icon: Award,
  },
  {
    title: 'Flutter & Dart',
    institution: 'Certificación Mobile',
    year: '2024',
    description: 'Desarrollo de aplicaciones multiplataforma, widgets, state management, navegación y consumo de APIs.',
    icon: Star,
  },
  {
    title: 'AWS Cloud',
    institution: 'Certificación Cloud',
    year: '2024',
    description: 'Arquitectura en la nube, servicios serverless, almacenamiento, bases de datos y seguridad en AWS.',
    icon: GraduationCap,
  },
  {
    title: 'Machine Learning',
    institution: 'Certificación ML',
    year: '2024',
    description: 'Modelos predictivos, redes neuronales, procesamiento de datos, entrenamiento y despliegue de modelos.',
    icon: Trophy,
  },
];

export function Certifications() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="certificaciones"
      className="relative py-20 lg:py-32 section-padding"
    >
      <div ref={ref} className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            Certificaciones
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Mis <span className="gradient-text">diplomas</span> y certificaciones
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Formación continua y certificaciones que respaldan mis conocimientos
            en diferentes áreas de la tecnología.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className={`group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary shrink-0 group-hover:scale-110 transition-transform">
                  <cert.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate pr-2">
                      {cert.title}
                    </h3>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-md shrink-0">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-sm text-primary/80 font-medium mb-2">
                    {cert.institution}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
