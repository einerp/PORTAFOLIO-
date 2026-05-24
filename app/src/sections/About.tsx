import { useInView } from '@/hooks/useInView';
import { Code2, Database, Cloud, Brain, Terminal, Globe } from 'lucide-react';

const stats = [
  { icon: Code2, label: 'Lenguajes', value: '5+' },
  { icon: Terminal, label: 'Proyectos', value: '15+' },
  { icon: Database, label: 'Bases de Datos', value: '3+' },
  { icon: Cloud, label: 'Servicios Cloud', value: '5+' },
];

export function About() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="sobre-mi"
      className="relative py-20 lg:py-32 section-padding"
    >
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Brain className="w-4 h-4" />
              Sobre Mí
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Apasionado por la{' '}
              <span className="gradient-text">tecnología</span> y el{' '}
              <span className="gradient-text">desarrollo</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy un desarrollador de software con formación sólida y certificaciones en
                múltiples tecnologías. Mi objetivo es crear soluciones eficientes, escalables
                e innovadoras que generen un impacto positivo.
              </p>
              <p>
                Tengo experiencia en desarrollo web con HTML, CSS y JavaScript, programación
                de algoritmos, manejo de bases de datos SQL, desarrollo móvil con Flutter,
                servicios en la nube con AWS, y modelos de Machine Learning.
              </p>
              <p>
                Me caracterizo por mi capacidad de aprendizaje continuo, atención al detalle
                y compromiso con la calidad del código. Siempre busco adoptar las mejores
                prácticas y mantenerme actualizado con las últimas tecnologías.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Ubicación: Colombia / Disponible remoto
              </span>
            </div>
          </div>

          <div
            className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-6 text-center hover:bg-secondary/80 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
