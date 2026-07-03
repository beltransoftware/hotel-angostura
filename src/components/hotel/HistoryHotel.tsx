"use client";

 
import { motion } from "framer-motion";

export default function HistoryHotel() {
  return (
    <section className="py-24 bg-angostura-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 space-y-6"
          >
            <h2 className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold">Nuestra Esencia</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-angostura-dark font-bold leading-tight">
              Un Refugio de Paz Frente a la Angostura
            </h3>
            <div className="font-sans text-gray-600 space-y-4 leading-relaxed">
              <p>
                Ubicado estratégicamente a orillas de la majestuosa represa de la Angostura en Cochabamba, el Hotel Angostura nace con la visión de ofrecer una hospitalidad inigualable. Nuestro compromiso es fusionar la tranquilidad de la naturaleza con los más altos estándares de servicio.
              </p>
              <p>
                Cada rincón ha sido diseñado pensando en tu descanso, utilizando materiales nobles que respetan el entorno y colores que invitan a la relajación. Ven a vivir una experiencia donde el tiempo parece detenerse, dejándote envolver por atardeceres dorados y la brisa fresca del lago.
              </p>
            </div>
            <div className="pt-4">
              <span className="font-serif italic text-2xl text-angostura-orange">Familia Fundadora</span>
            </div>
          </motion.div>

          {/* Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative h-[500px] w-full mt-12 lg:mt-0"
          >
            {/* Main large image */}
            <img
              src="/images/hotel/history-1.jpg"
              alt="Vista exterior del hotel"
              className="absolute top-0 right-0 w-[85%] md:w-[80%] h-[350px] md:h-[400px] object-cover rounded-2xl shadow-2xl"
            />
            {/* Overlapping smaller image */}
            <img
              src="/images/hotel/history-2.jpg"
              alt="Detalle interior exclusivo"
              className="absolute bottom-0 left-0 w-[70%] md:w-[60%] h-[250px] md:h-[300px] object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-8 border-angostura-cream z-10"
            />

            {/* Decorative block */}
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-angostura-green/15 -z-10 rounded-full blur-3xl"></div>
            <div className="absolute top-8 right-8 w-40 h-40 bg-angostura-orange/15 -z-10 rounded-full blur-3xl"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
