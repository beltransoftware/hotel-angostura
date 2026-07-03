"use client";

import { motion } from "framer-motion";
import { PartyPopper } from "lucide-react";

export default function RestaurantPromos() {
  return (
    <section className="py-24 bg-angostura-dark text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#e65c00 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-3 bg-angostura-orange rounded-full mb-6 text-white"
          >
            <PartyPopper size={32} />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold mb-4"
          >
            Especial 50 Aniversario
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold mb-6"
          >
            Menú Degustación &quot;Las Gaviotas&quot;
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-gray-300 leading-relaxed text-lg"
          >
            Celebra con nosotros medio siglo de tradición. Hemos preparado un menú degustación de 5 tiempos que hace un recorrido por los platos más emblemáticos que han marcado nuestra historia desde 1976.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <a
            href="#reserva"
            className="px-12 py-4 bg-transparent border-2 border-angostura-orange text-angostura-orange font-sans text-sm uppercase tracking-widest hover:bg-angostura-orange hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(230,92,0,0.3)] hover:shadow-[0_0_25px_rgba(230,92,0,0.6)]"
          >
            Reservar Experiencia
          </a>
        </motion.div>
      </div>
    </section>
  );
}
