import { useInView } from '@/hooks/useInView';
import { 
  FileCode2, 
  Palette, 
  Smartphone, 
  Cloud, 
  BrainCircuit,
  Server,
  Code
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Web',
    icon: FileCode2,
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
  {
    title: 'Backend & Datos',
    icon: Server,
    skills: [
      { name: 'SQL', level: 88 },
      { name: 'Bases de Datos', level: 85 },
      { name: 'Algoritmos', level: 90 },
      { name: 'APIs REST', level: 80 },
    ],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: [
      { name: 'Flutter', level: 85 },
      { name: 'Dart', level: 80 },
      { name: 'UI Mobile', level: 88 },
      { name: 'State Management', level: 78 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: [
      { name: 'AWS', level: 82 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'CI/CD', level: 75 },
      { name: 'Serverless', level: 70 },
    ],
  },
  {
    title: 'Machine Learning',
    icon: BrainCircuit,
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Modelos ML', level: 80 },
      { name: 'Análisis de Datos', level: 82 },
      { name: 'TensorFlow/PyTorch', level: 75 },
    ],
  },
  {
    title: 'Herramientas',
    icon: Code,
    skills: [
      { name: 'VS Code', level: 95 },
      { name: 'Terminal/CLI', level: 88 },
      { name: 'Postman', level: 85 },
      { name: 'Docker', level: 70 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, isInView } = useInView();

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            width: isInView ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="habilidades"
      className="relative py-20 lg:py-32 section-padding"
    >
      <div ref={ref} className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Palette className="w-4 h-4" />
            Habilidades
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tecnologías que <span className="gradient-text">domino</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conjunto de habilidades técnicas adquiridas a través de formación certificada
            y práctica constante en proyectos reales.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                  <category.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>

              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={categoryIndex * 100 + skillIndex * 150}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
