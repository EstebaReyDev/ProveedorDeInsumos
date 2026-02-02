import { useEffect, useRef } from 'react';
import { FlaskConical, Scroll, Truck, Check } from 'lucide-react';

const pillars = [
  {
    icon: FlaskConical,
    title: 'Químicos de alto rendimiento',
    description: 'Desinfección de alto espectro que rinde un 30% más por m². Formulaciones concentradas que reducen frecuencia de aplicación y stock en depósito.',
    features: ['Amonios cuaternarios de 5ª generación', 'Desinfectantes hospitalarios', 'Detergentes neutros y alcalinos']
  },
  {
    icon: Scroll,
    title: 'Papelería Tissue institucional',
    description: 'Rollos jumbo, toallas intercaladas y dispensers de alta capacidad. Menos recambios, menor consumo, menor costo total de uso.',
    features: ['Papel higiénico jumbo 200-500m', 'Toallas en Z y rollo', 'Dispensers de alta durabilidad']
  },
  {
    icon: Truck,
    title: 'Logística propia garantizada',
    description: 'Flota propia con cobertura en AMBA y principales ciudades. Entregas programadas sin sorpresas, con seguimiento en tiempo real.',
    features: ['Entregas en 24-48 horas', 'Cobertura AMBA y regiones', 'Seguimiento de pedidos']
  }
];

export default function Solution() {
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
      className="relative py-20 lg:py-28 bg-[#F8F9FA]"
    >
      <div className="swiss-grid">
        {/* Section Header */}
        <div className="col-span-12 lg:col-span-8 col-start-1 lg:col-start-3 text-center mb-16">
          <div className="reveal opacity-0 mb-4">
            <span className="swiss-label text-[#0984E3]">Nuestra propuesta de valor</span>
          </div>
          <h2 className="reveal opacity-0 swiss-heading text-[#2D3436] text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ animationDelay: '0.1s' }}>
            Plan Integral de Suministros con Auditoría de Costos
          </h2>
          <p className="reveal opacity-0 swiss-body text-[#636E72] text-lg max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
            No vendemos productos. Entregamos tranquilidad operativa mediante un sistema de suministro diseñado para instituciones que no pueden detenerse.
          </p>
        </div>

        {/* Product Image */}
        <div className="reveal opacity-0 col-span-12 mb-12" style={{ animationDelay: '0.25s' }}>
          <div className="relative overflow-hidden">
            <img 
              src="/products.jpg" 
              alt="Productos de higiene institucional" 
              className="w-full h-auto max-h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FA] via-transparent to-transparent" />
          </div>
        </div>

        {/* Pillar Cards */}
        {pillars.map((pillar, index) => (
          <div 
            key={pillar.title}
            className="reveal opacity-0 col-span-12 md:col-span-4"
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className="pillar-card h-full bg-white">
              <div className="w-14 h-14 bg-[#0984E3]/10 flex items-center justify-center mb-6">
                <pillar.icon className="w-7 h-7 text-[#0984E3]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-[#2D3436] mb-4">
                {pillar.title}
              </h3>
              <p className="text-[#636E72] leading-relaxed mb-6">
                {pillar.description}
              </p>
              <ul className="space-y-3">
                {pillar.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#0984E3] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-sm text-[#2D3436]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {/* Offer Banner */}
        <div className="reveal opacity-0 col-span-12 mt-12" style={{ animationDelay: '0.6s' }}>
          <div className="p-8 lg:p-12 bg-white border-2 border-[#0984E3]">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-semibold text-[#2D3436] mb-2">
                  Auditoría de Costos sin cargo
                </h3>
                <p className="text-[#636E72]">
                  Analizamos su consumo actual y le presentamos un plan de optimización con retorno de inversión estimado.
                </p>
              </div>
              <div className="flex items-center gap-4 text-[#0984E3] font-semibold">
                <span className="text-lg">Valoración gratuita</span>
                <div className="w-12 h-12 bg-[#0984E3] flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
