import { useEffect, useRef } from 'react';
import { AlertTriangle, PackageX, TrendingUp, Clock } from 'lucide-react';

const problems = [
  {
    icon: PackageX,
    title: 'Roturas de stock',
    description: 'Cuando más lo necesita, el proveedor no tiene disponibilidad. Su operación se detiene.'
  },
  {
    icon: TrendingUp,
    title: 'Químicos ineficientes',
    description: 'Productos que prometen rendimiento pero requieren el doble de dosis para obtener resultados mediocres.'
  },
  {
    icon: Clock,
    title: 'Costos ocultos',
    description: 'Precios que parecen competitivos hasta que suman cargos por envío, urgencias y stock de seguridad.'
  }
];

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white"
    >
      <div className="swiss-grid">
        {/* Section Header */}
        <div className="col-span-12 lg:col-span-8 col-start-1 lg:col-start-3 text-center mb-16">
          <div className="reveal opacity-0 flex items-center justify-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-[#E17055]" />
            <span className="swiss-label text-[#E17055]">El problema que enfrentan muchas instituciones</span>
          </div>
          <h2 className="reveal opacity-0 swiss-heading text-[#2D3436] text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ animationDelay: '0.1s' }}>
            Los riesgos de trabajar con proveedores informales
          </h2>
          <p className="reveal opacity-0 swiss-body text-[#636E72] text-lg max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
            Gerentes de operaciones y compras pierden tiempo y dinero todos los días por decisiones que parecen ahorrar, pero terminan costando el triple.
          </p>
        </div>

        {/* Problem Cards */}
        {problems.map((problem, index) => (
          <div 
            key={problem.title}
            className="reveal opacity-0 col-span-12 md:col-span-4"
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className="h-full p-8 bg-[#F8F9FA] border-t-4 border-[#E17055]">
              <problem.icon className="w-10 h-10 text-[#E17055] mb-6" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-[#2D3436] mb-3">
                {problem.title}
              </h3>
              <p className="text-[#636E72] leading-relaxed">
                {problem.description}
              </p>
            </div>
          </div>
        ))}

        {/* Impact Statement */}
        <div className="reveal opacity-0 col-span-12 mt-12" style={{ animationDelay: '0.6s' }}>
          <div className="p-8 bg-[#2D3436] text-white text-center">
            <p className="text-lg lg:text-xl font-medium">
              "El costo de un proveedor poco confiable no se mide solo en dinero. 
              <span className="text-[#0984E3]"> Se mide en operaciones detenidas, clientes insatisfechos y personal desmotivado.</span>"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
