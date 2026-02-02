import { useState, useEffect, useRef } from 'react';
import { Send, Phone, Building2, User, Package, CheckCircle, Clock, MapPin, FileText, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const consumptionRanges = [
  { value: 'Hasta $50.000/mes', label: 'Hasta $50.000/mes' },
  { value: '$50.000 - $150.000/mes', label: '$50.000 - $150.000/mes' },
  { value: '$150.000 - $500.000/mes', label: '$150.000 - $500.000/mes' },
  { value: 'Más de $500.000/mes', label: 'Más de $500.000/mes' }
];

const faqs = [
  {
    question: '¿Cuáles son los tiempos de entrega?',
    answer: 'Entregamos en AMBA en 24-48 horas hábiles. Para el interior del país, los plazos varían entre 2-5 días hábiles según la ubicación.'
  },
  {
    question: '¿A qué zonas realizan despachos?',
    answer: 'Cobertura en todo el territorio argentino. AMBA con logística propia. Interior del país mediante transportes certificados.'
  },
  {
    question: '¿Qué opciones de facturación ofrecen?',
    answer: 'Facturación A y B. Condiciones de pago: contado, 30 días con cheque o transferencia, y líneas de crédito para clientes recurrentes.'
  }
];

export default function QuoteForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState('');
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult('Enviando...');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Agregar access_key de Web3Forms
    formData.append('access_key', 'f4659446-ea98-4cf8-98b7-907a9f9f5f31');
    
    // Configurar asunto del email
    const company = formData.get('company') as string;
    formData.append('subject', `Nueva solicitud de cotización - ${company}`);
    
    // Configurar from_name para que aparezca el nombre del remitente
    const name = formData.get('name') as string;
    formData.append('from_name', name);
    
    // Convertir a JSON para la API
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: json,
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsSubmitted(true);
        setResult('¡Email enviado con éxito!');
      } else {
        setResult('Error al enviar. Intente nuevamente.');
        console.error('Error:', data);
      }
    } catch (error) {
      setResult('Error de conexión. Intente nuevamente.');
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="cotizacion" className="relative py-20 lg:py-28 bg-[#F8F9FA]">
        <div className="swiss-grid">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3">
            <div className="bg-white p-12 text-center border-2 border-[#0984E3]">
              <div className="w-20 h-20 bg-[#0984E3]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#0984E3]" />
              </div>
              <h3 className="text-3xl font-bold text-[#2D3436] mb-4">
                ¡Solicitud enviada con éxito!
              </h3>
              <p className="text-lg text-[#636E72] mb-6">
                Un asesor técnico se comunicará con usted en menos de 24 horas hábiles con su presupuesto personalizado.
              </p>
              <div className="flex items-center justify-center gap-2 text-[#0984E3]">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Tiempo estimado de respuesta: 24 horas</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      id="cotizacion" 
      className="relative py-20 lg:py-28 bg-[#F8F9FA]"
    >
      <div className="swiss-grid">
        {/* Section Header */}
        <div className="col-span-12 lg:col-span-8 col-start-1 lg:col-start-3 text-center mb-12">
          <div className="reveal opacity-0 mb-4">
            <span className="swiss-label text-[#0984E3]">Comience hoy</span>
          </div>
          <h2 className="reveal opacity-0 swiss-heading text-[#2D3436] text-3xl sm:text-4xl lg:text-5xl mb-6" style={{ animationDelay: '0.1s' }}>
            Solicite su cotización personalizada
          </h2>
          <p className="reveal opacity-0 swiss-body text-[#636E72] text-lg" style={{ animationDelay: '0.2s' }}>
            Complete el formulario y reciba su presupuesto en menos de 24 horas hábiles.
          </p>
        </div>

        {/* Form Container */}
        <div className="reveal opacity-0 col-span-12 lg:col-span-8 lg:col-start-3" style={{ animationDelay: '0.3s' }}>
          <div className="bg-white p-8 lg:p-12 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Hidden botcheck for spam protection */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#2D3436] font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-[#0984E3]" />
                    Nombre completo
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Su nombre"
                    className="h-12 border-gray-200 focus:border-[#0984E3] focus:ring-[#0984E3]"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-[#2D3436] font-medium flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0984E3]" />
                    Empresa
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    required
                    placeholder="Nombre de su empresa"
                    className="h-12 border-gray-200 focus:border-[#0984E3] focus:ring-[#0984E3]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#2D3436] font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0984E3]" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="su@email.com"
                    className="h-12 border-gray-200 focus:border-[#0984E3] focus:ring-[#0984E3]"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#2D3436] font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#0984E3]" />
                    Teléfono
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+54 11 0000 0000"
                    className="h-12 border-gray-200 focus:border-[#0984E3] focus:ring-[#0984E3]"
                  />
                </div>
              </div>

              {/* Consumption Volume */}
              <div className="space-y-2">
                <Label htmlFor="volume" className="text-[#2D3436] font-medium flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#0984E3]" />
                  Volumen de consumo mensual
                </Label>
                <Select name="volume" required>
                  <SelectTrigger className="h-12 border-gray-200 focus:border-[#0984E3] focus:ring-[#0984E3]">
                    <SelectValue placeholder="Seleccione un rango" />
                  </SelectTrigger>
                  <SelectContent>
                    {consumptionRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-[#0984E3] hover:bg-[#0770C2] text-white font-semibold text-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Solicitar cotización
                  </span>
                )}
              </Button>

              {result && (
                <p className={`text-center text-sm ${result.includes('éxito') ? 'text-green-600' : 'text-red-500'}`}>
                  {result}
                </p>
              )}

              <p className="text-center text-sm text-[#636E72]">
                Al enviar, acepta que un asesor se comunique vía WhatsApp o llamada telefónica.
              </p>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="reveal opacity-0 col-span-12 lg:col-span-8 lg:col-start-3 mt-12" style={{ animationDelay: '0.4s' }}>
          <div className="text-center mb-8">
            <span className="swiss-label text-[#636E72]">Preguntas frecuentes</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 border border-gray-100">
                <div className="flex items-start gap-3 mb-3">
                  {index === 0 && <Clock className="w-5 h-5 text-[#0984E3] flex-shrink-0" />}
                  {index === 1 && <MapPin className="w-5 h-5 text-[#0984E3] flex-shrink-0" />}
                  {index === 2 && <FileText className="w-5 h-5 text-[#0984E3] flex-shrink-0" />}
                  <h4 className="font-semibold text-[#2D3436] text-sm">{faq.question}</h4>
                </div>
                <p className="text-sm text-[#636E72]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
