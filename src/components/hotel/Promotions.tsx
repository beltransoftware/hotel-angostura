"use client";

 
import { motion } from "framer-motion";
import { CalendarDays, Star } from "lucide-react";

export default function Promotions() {
  return (
    <section className="py-32 relative overflow-hidden bg-angostura-dark">
      {/* Vibrant Background Gradients - Romantic Red Touch */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-red-700/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, type: "spring" }}
          className="bg-white/5 backdrop-blur-2xl p-8 md:p-16 rounded-[3rem] shadow-2xl border border-rose-500/20 flex flex-col md:flex-row items-center gap-12"
        >
          
          <div className="md:w-1/2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3 text-rose-400"
            >
              <CalendarDays size={24} />
              <span className="uppercase tracking-[0.2em] text-sm font-bold">Paquete Especial</span>
            </motion.div>
            
            <motion.h3 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-5xl md:text-6xl text-white font-black leading-tight"
            >
              <span className="text-rose-500">Escapada</span> Romántica
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-sans text-gray-300 leading-relaxed text-lg"
            >
              Sorprende a esa persona especial con una velada mágica a orillas de la Laguna. Disfruten de una habitación íntima, elegantemente decorada con pétalos de rosa y a la tenue luz de las velas. El paquete incluye una exquisita botella de vino y una fina selección de chocolates para hacer de su estancia una experiencia verdaderamente inolvidable.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <a 
                href="https://wa.me/59179382971?text=Hola,%20quisiera%20consultar%20sobre%20el%20paquete%20escapada%20romántica"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-10 py-4 bg-rose-600 text-white font-sans text-sm uppercase tracking-widest hover:bg-white hover:text-rose-600 transition-all duration-300 rounded-full shadow-[0_0_20px_rgba(225,29,72,0.5)] hover:shadow-[0_0_30px_rgba(225,29,72,0.8)] hover:scale-105"
              >
                <span>Consultar Paquete</span>
                <Star size={16} />
              </a>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="md:w-1/2 w-full relative"
          >
            {/* Decorative elements behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 to-red-800 rounded-[3rem] rotate-6 scale-105 opacity-50 blur-md"></div>
            
            <div className="relative h-80 md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-rose-500/20">
              <img 
                src="/images/hotel/promo-romantic.jpg" 
                alt="Escapada romántica" 
                className="absolute inset-0 w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}
