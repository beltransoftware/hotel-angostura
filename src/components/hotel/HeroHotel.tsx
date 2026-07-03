"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroHotel() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-angostura-dark">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-110"
      >
        <img 
          src="/images/hotel/hero.jpg" 
          alt="Hotel Angostura Fondo" 
          className="w-full h-full object-cover object-center transform scale-105"
          fetchPriority="high"
        />

        {/* Vibrant Gradient Overlay: Green to Orange */}
        <div className="absolute inset-0 bg-gradient-to-br from-angostura-green/70 via-angostura-dark/50 to-angostura-orange/60 mix-blend-multiply" />
      </motion.div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          className="px-6 py-2 bg-angostura-orange rounded-full text-white uppercase tracking-[0.3em] text-xs font-bold mb-8 shadow-[0_0_20px_rgba(230,92,0,0.5)]"
        >
          Paraíso en Cochabamba
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-white font-serif text-5xl md:text-8xl font-black leading-none mb-10 drop-shadow-2xl"
        >
          Donde el lujo <br className="hidden md:block" /> se encuentra con la naturaleza
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a
            href="#habitaciones"
            className="inline-flex items-center justify-center px-12 py-5 bg-angostura-green text-white font-sans text-sm uppercase tracking-widest font-bold rounded-full hover:bg-white hover:text-angostura-green hover:scale-105 hover:shadow-[0_0_30px_rgba(45,106,79,0.8)] transition-all duration-300"
          >
            Descubrir Habitaciones
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 text-white"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="bg-angostura-orange/80 p-3 rounded-full backdrop-blur-md"
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
