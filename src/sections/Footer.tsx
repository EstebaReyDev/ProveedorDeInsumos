import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#2D3436] text-white py-16">
      <div className="swiss-grid">
        {/* Main Footer Content */}
        <div className="col-span-12 lg:col-span-4 mb-10 lg:mb-0">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Higiene Profesional</h3>
            <p className="text-gray-400 text-sm">Suministros de higiene y limpieza B2B</p>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
            Centro de fabricación y distribución logística de soluciones químicas y papelera institucional para empresas que no pueden detenerse.
          </p>
        </div>

        {/* Contact Info */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4 mb-10 lg:mb-0">
          <h4 className="swiss-label text-[#0984E3] mb-6">Contacto</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#0984E3] flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-gray-300">+54 11 0000-0000</span>
                <p className="text-gray-500 text-xs mt-0.5">Lunes a Viernes de 8 a 18 hs</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#0984E3] flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">ventas@higienprofesional.com.ar</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0984E3] flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">Buenos Aires, Argentina</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#0984E3] flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">Horario de atención: Lun-Vie 8:00-18:00</span>
            </li>
          </ul>
        </div>

        {/* Sectors */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <h4 className="swiss-label text-[#0984E3] mb-6">Sectores que atendemos</h4>
          <ul className="space-y-2">
            {[
              'Hospitales y clínicas',
              'Industrias alimenticias',
              'Hoteles y gastronomía',
              'Instituciones educativas',
              'Oficinas y corporativos',
              'Centros deportivos'
            ].map((sector) => (
              <li key={sector} className="text-gray-300 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0984E3] rounded-full" />
                {sector}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Bar */}
        <div className="col-span-12 mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Higiene Profesional. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-gray-500 text-sm">Registro ANMAT</span>
              <span className="text-gray-500 text-sm">ISO 9001</span>
              <span className="text-gray-500 text-sm">BPM</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
