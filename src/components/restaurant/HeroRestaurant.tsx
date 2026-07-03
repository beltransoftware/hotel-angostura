"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, UtensilsCrossed } from "lucide-react";

export default function HeroRestaurant() {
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
          src="/images/restaurant/hero.jpg" 
          alt="Cabaña Las Gaviotas Fondo" 
          className="w-full h-full object-cover object-center transform scale-105"
          fetchPriority="high"
        />
        {/* Vibrant Gradient Overlay: Orange to Green */}
        <div className="absolute inset-0 bg-gradient-to-tr from-angostura-orange/60 via-angostura-dark/60 to-angostura-green/60 mix-blend-multiply" />
      </motion.div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        
        {/* 50th Anniversary Badge - animated */}
        <motion.div 
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 15,
            duration: 1.5 
          }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-angostura-orange rounded-full blur-xl opacity-50 animate-pulse" />
          <div className="relative w-36 h-36 mx-auto rounded-full border-2 border-angostura-orange bg-angostura-dark/80 backdrop-blur-sm flex flex-col items-center justify-center shadow-[0_0_30px_rgba(230,92,0,0.4)]">
            <UtensilsCrossed className="text-angostura-orange mb-1" size={24} />
            <span className="text-angostura-orange font-serif text-3xl font-black leading-none">50</span>
            <span className="text-white text-xs tracking-widest uppercase mt-1">Años</span>
            <span className="text-gray-400 text-[10px] tracking-widest mt-1">1976 - 2026</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-white font-serif text-6xl md:text-8xl font-black leading-none mb-8 drop-shadow-2xl"
        >
          Cabaña <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-angostura-orange to-angostura-green">Las Gaviotas</span>
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="px-10 py-4 bg-angostura-orange text-white font-sans text-sm uppercase tracking-widest hover:bg-white hover:text-angostura-orange hover:scale-105 transition-all duration-300 rounded-full"
          >
            Ver Menú
          </a>
          <a
            href="#reserva"
            className="px-10 py-4 border border-white text-white font-sans text-sm uppercase tracking-widest hover:bg-white hover:text-angostura-dark hover:scale-105 transition-all duration-300 rounded-full"
          >
            Reservar Mesa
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
          className="bg-angostura-green/80 p-3 rounded-full backdrop-blur-md"
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
