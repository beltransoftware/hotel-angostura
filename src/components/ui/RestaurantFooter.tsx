import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

export default function RestaurantFooter() {
  return (
    <footer className="bg-angostura-dark text-white py-16 border-t border-angostura-orange/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-angostura-orange mb-4 font-bold">
              <span className="text-white">CABAÑA</span> LAS GAVIOTAS
            </h3>
            <p className="font-sans text-sm leading-relaxed mb-6 text-gray-400">
              El punto de encuentro de familias y viajeros que buscan el auténtico sabor de Cochabamba desde 1976.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1c2SQQurGq/" target="_blank" rel="noopener noreferrer" aria-label="Visítanos en Facebook" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/restaurantecabanalasgaviotas?igsh=MW9lc2NuOTZ6djJlcg==" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en Instagram" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.tiktok.com/@rest.cabana.las.gaviotas?_r=1&_t=ZS-973J9jps8or" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en TikTok" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              <a href="https://wa.me/59170727912" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Contacto Restaurante</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-0.5 text-white shrink-0" />
                <span>orillas de la laguna Angostura, Cochabamba, Bolivia</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-white shrink-0" />
                <span>+591 70727912</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="md:col-span-1">
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Navegación</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-400">
              <li>
                <Link href="/restaurante" className="text-gray-400 hover:text-angostura-orange transition-colors">
                  Menú y Reservas
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-400 hover:text-angostura-orange transition-colors">
                  Volver al Hotel
                </Link>
              </li>
            </ul>
          </div>

          {/* Ubicación */}
          <div className="md:col-span-1">
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Ubicación</h4>
            <div className="w-full h-32 rounded-xl overflow-hidden shadow-lg border border-white/10 relative group">
              <iframe 
                src="https://maps.google.com/maps?q=Restaurante%20Caba%C3%B1a%20Las%20Gaviotas,%20Cochabamba&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm font-sans flex flex-col md:flex-row justify-between items-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Restaurante Cabaña Las Gaviotas. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado con excelencia.</p>
        </div>
      </div>
    </footer>
  );
}
