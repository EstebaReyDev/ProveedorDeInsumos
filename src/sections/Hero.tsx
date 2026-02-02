import { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Truck, FlaskConical } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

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

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    const formSection = document.getElementById('cotizacion');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen bg-white overflow-hidden"
    >
      {/* Background Pattern - Swiss Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, #2D3436 1px, transparent 1px),
              linear-gradient(to bottom, #2D3436 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 swiss-grid min-h-screen items-center pt-24 pb-16">
        {/* Left Column - Main Content */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
          {/* Sector Badge */}
          <div className="reveal opacity-0 mb-6">
            <span className="swiss-label text-[#0984E3]">
              Industrias · Sanidad · Gastronomía · Educación
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="reveal opacity-0 swiss-heading text-[#2D3436] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6" style={{ animationDelay: '0.1s' }}>
            Higiene profesional
            <br />
            <span className="text-[#0984E3]">de punta a punta.</span>
          </h1>

          {/* Subheadline */}
          <p className="reveal opacity-0 swiss-body text-[#636E72] text-lg sm:text-xl lg:text-2xl max-w-2xl mb-8" style={{ animationDelay: '0.2s' }}>
            Directo de fábrica a su institución. Suministro ininterrumpido y optimización de costos operativos mediante venta directa y marcas líderes.
          </p>

          {/* Value Props */}
          <div className="reveal opacity-0 flex flex-wrap gap-6 mb-10" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0984E3]" />
              <span className="text-sm font-medium text-[#2D3436]">Stock garantizado</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#0984E3]" />
              <span className="text-sm font-medium text-[#2D3436]">Logística propia</span>
            </div>
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-[#0984E3]" />
              <span className="text-sm font-medium text-[#2D3436]">Químicos de alto rendimiento</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="reveal opacity-0" style={{ animationDelay: '0.4s' }}>
            <button 
              onClick={scrollToForm}
              className="cta-button group"
            >
              Solicitar cotización personalizada
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="mt-4 text-sm text-[#636E72]">
              Respuesta en menos de 24 horas hábiles
            </p>
          </div>
        </div>

        {/* Right Column - Stats/Visual */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center mt-12 lg:mt-0">
          <div className="reveal opacity-0 bg-[#F8F9FA] p-8 border-l-4 border-[#0984E3]" style={{ animationDelay: '0.5s' }}>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-[#2D3436]">500+</div>
                <div className="text-sm text-[#636E72] mt-1">Instituciones confían en nosotros</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-[#2D3436]">30%</div>
                <div className="text-sm text-[#636E72] mt-1">Ahorro promedio en costos</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-[#2D3436]">24h</div>
                <div className="text-sm text-[#636E72] mt-1">Tiempo de respuesta</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-[#2D3436]">15+</div>
                <div className="text-sm text-[#636E72] mt-1">Años de experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
