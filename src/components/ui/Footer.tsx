import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-angostura-dark-green text-white py-16 border-t border-angostura-dark-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-angostura-orange mb-4 font-bold">
              <span className="text-white">HOTEL</span> ANGOSTURA
            </h3>
            <p className="font-sans text-sm leading-relaxed mb-6 text-gray-200">
              Una experiencia de exclusividad y tradición a orillas de la represa de la Angostura en Cochabamba, Bolivia. Relájate y disfruta del mejor paisaje.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1D7XvwnzdV/" target="_blank" rel="noopener noreferrer" aria-label="Visítanos en Facebook" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/hotel_angostura?igsh=azN2ejd3bHlmaDlm" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en Instagram" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.tiktok.com/@hotel.angostura?_r=1&_t=ZS-973JGZvl8Nc" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en TikTok" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              <a href="https://wa.me/59179382971" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-angostura-orange hover:text-white hover:border-angostura-orange transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Contacto</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-200">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-0.5 text-white shrink-0" />
                <span>orillas de la laguna Angostura, Cochabamba, Bolivia</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-white shrink-0" />
                <span>+591 79382971</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="md:col-span-1">
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Navegación</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-200">
              <li>
                <Link href="/" className="text-gray-300 hover:text-angostura-orange transition-colors">
                  Inicio Hotel
                </Link>
              </li>
              <li>
                <Link href="/restaurante" className="text-gray-300 hover:text-angostura-orange transition-colors">
                  El Restaurante
                </Link>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="md:col-span-1">
            <h4 className="font-serif text-lg text-angostura-orange mb-4 tracking-wider uppercase font-bold">Ubicación</h4>
            <div className="w-full h-32 rounded-xl overflow-hidden shadow-lg border border-white/10 relative group">
              <iframe 
                src="https://maps.google.com/maps?q=HOTEL%20ANGOSTURA,%20Zona%20Angostura%20km.%2017%20hacia,%20Tarata&t=&z=15&ie=UTF8&iwloc=&output=embed" 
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

        <div className="mt-16 pt-8 border-t border-white/20 text-center text-sm font-sans flex flex-col md:flex-row justify-between items-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Hotel Angostura. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado con excelencia.</p>
        </div>
      </div>
    </footer>
  );
}
