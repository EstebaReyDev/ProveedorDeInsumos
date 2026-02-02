import { useEffect, useRef } from 'react';
import { Award, ShieldCheck, FileCheck, Quote } from 'lucide-react';

const clients = [
  { name: 'Banco Nación', logo: '/clients/01.png' },
  { name: 'CEVA', logo: '/clients/02.png' },
  { name: 'Municipalidad de San Isidro', logo: '/clients/03.png' },
  { name: 'OSDEPYM', logo: '/clients/04.png' },
  { name: 'YPF', logo: '/clients/05.png' },
  { name: 'APM Terminals', logo: '/clients/06.png' },
  { name: 'CONARCO', logo: '/clients/08.png' },
  { name: 'Hipódromo Argentino de Palermo', logo: '/clients/09.png' },
  { name: 'Exolgan', logo: '/clients/11.png' },
  { name: 'Sanatorio Modelo de Caseros', logo: '/clients/15.png' },
];

const certifications = [
  {
    icon: ShieldCheck,
    title: 'Registro ANMAT',
    description: 'Productos químicos autorizados por la Administración Nacional de Medicamentos, Alimentos y Tecnología Médica.'
  },
  {
    icon: FileCheck,
    title: 'Normas ISO',
    description: 'Procesos certificados bajo estándares internacionales de calidad y seguridad.'
  },
  {
    icon: Award,
    title: 'Buenas Prácticas de Manufactura',
    description: 'Fabricación bajo estrictos protocolos de higiene y control de calidad.'
  }
];

const testimonials = [
  {
    quote: 'Desde que cambiamos a este proveedor, eliminamos las roturas de stock en el hospital. La puntualidad es del 100%.',
    author: 'Carlos Martínez',
    role: 'Gerente de Operaciones',
    company: 'Hospital Privado del Sur'
  },
  {
    quote: 'La auditoría de costos nos mostró un ahorro del 28% en el primer año. El ROI fue inmediato.',
    author: 'Laura Benítez',
    role: 'Directora de Compras',
    company: 'Cadena de Restaurantes Grill & Co'
  }
];

export default function Credibility() {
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

  // Duplicar los clientes para crear el efecto infinito
  const duplicatedClients = [...clients, ...clients];

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="swiss-grid">
        {/* Section Header */}
        <div className="col-span-12 lg:col-span-8 col-start-1 lg:col-start-3 text-center mb-12">
          <div className="reveal opacity-0 mb-4">
            <span className="swiss-label text-[#0984E3]">Confían en nosotros</span>
          </div>
          <h2 className="reveal opacity-0 swiss-heading text-[#2D3436] text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ animationDelay: '0.1s' }}>
            Empresas e instituciones que ya optimizaron sus costos
          </h2>
        </div>
      </div>

      {/* Carousel Container - Full Width */}
      <div className="reveal opacity-0 mb-16" style={{ animationDelay: '0.2s' }}>
        <div className="relative">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling Track */}
          <div className="flex animate-scroll-left">
            {duplicatedClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 mx-8 lg:mx-12"
              >
                <div className="w-40 h-24 lg:w-48 lg:h-28 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="swiss-grid">
        {/* Certifications */}
        <div className="reveal opacity-0 col-span-12 mb-16" style={{ animationDelay: '0.3s' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div key={cert.title} className="flex items-start gap-4 p-6 bg-[#F8F9FA]">
                <cert.icon className="w-8 h-8 text-[#0984E3] flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <h4 className="font-semibold text-[#2D3436] mb-1">{cert.title}</h4>
                  <p className="text-sm text-[#636E72]">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Divider */}
        <div className="col-span-12 section-divider mb-16" />

        {/* Testimonials */}
        <div className="reveal opacity-0 col-span-12" style={{ animationDelay: '0.4s' }}>
          <div className="text-center mb-10">
            <span className="swiss-label text-[#0984E3]">Lo que dicen nuestros clientes</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.author}
                className="relative p-8 bg-white border border-gray-100"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-[#0984E3]/20" />
                <p className="text-lg text-[#2D3436] leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0984E3]/10 flex items-center justify-center">
                    <span className="text-[#0984E3] font-semibold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2D3436]">{testimonial.author}</div>
                    <div className="text-sm text-[#636E72]">{testimonial.role}</div>
                    <div className="text-sm text-[#0984E3]">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
