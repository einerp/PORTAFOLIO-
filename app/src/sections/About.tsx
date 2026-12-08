import { useInView } from '@/hooks/useInView';
import { Code2, Database, GitBranch, ShieldCheck, Globe } from 'lucide-react';

const capabilities = [
  {
    icon: Code2,
    title: 'Aplicaciones web',
    description: 'Interfaces adaptables y operaciones completas de gestión, ventas e inventario.',
  },
  {
    icon: Database,
    title: 'Datos y persistencia',
    description: 'PostgreSQL y Supabase para información estructurada, transacciones y almacenamiento.',
  },
  {
    icon: ShieldCheck,
    title: 'Acceso y seguridad',
    description: 'Autenticación, contraseñas cifradas, sesiones protegidas y permisos por usuario.',
  },
  {
    icon: GitBranch,
    title: 'Calidad y entrega',
    description: 'Pruebas automatizadas, GitHub Actions y despliegues con verificaciones de calidad.',
  },
];

export function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="sobre-mi" className="relative py-20 lg:py-32 section-padding">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Code2 className="w-4 h-4" />
              Sobre mí
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Desarrollo software <span className="gradient-text">útil, verificable y seguro</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy desarrollador de software con experiencia en aplicaciones web full-stack.
                He construido sistemas de gestión para restaurantes con autenticación, punto de
                venta, inventario, facturación, clientes, contabilidad y reportes.
              </p>
              <p>
                Trabajo con JavaScript, Node.js, Express, React, TypeScript, PostgreSQL y
                Supabase. También implemento pruebas y pipelines de CI/CD con GitHub Actions
                para comprobar la calidad antes de cada despliegue.
              </p>
              <p>
                Me interesa convertir necesidades concretas en soluciones claras, cuidando la
                seguridad, la experiencia de usuario y el mantenimiento del código.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Colombia · Disponible para trabajo remoto
              </span>
            </div>
          </div>

          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className="glass-card rounded-2xl p-6 hover:bg-secondary/80 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                  <capability.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{capability.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
