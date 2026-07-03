"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const photos = [
  { id: 1, title: "Atardecer en el Lago", url: "/images/hotel/gallery-1.jpg" },
  { id: 2, title: "Naturaleza Viva", url: "/images/hotel/gallery-2.jpg" },
  { id: 3, title: "Relajación Total", url: "/images/hotel/gallery-3.jpg" },
  { id: 4, title: "Momentos Únicos", url: "/images/hotel/gallery-4.jpg" },
  { id: 5, title: "Exclusividad", url: "/images/hotel/gallery-5.jpg" },
];

export default function PhotoGalleryMasonry() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(2);

  return (
    <section className="py-32 bg-angostura-dark relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-angostura-green/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-angostura-orange/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 border border-angostura-green/50 rounded-full text-angostura-green uppercase tracking-[0.2em] text-xs font-bold mb-6"
          >
            Nuestros Momentos
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-white font-black"
          >
            Galería del Hotel
          </motion.h3>
        </div>

        {/* Expanding Accordion Gallery */}
        <div className="flex flex-col md:flex-row h-[75vh] md:h-[600px] w-full gap-4">
          {photos.map((photo, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <motion.div
                key={photo.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                animate={{
                  flex: isHovered ? 4 : 1,
                  clipPath: isHovered
                    ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                    : "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)"
                }}
                transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                className="relative overflow-hidden rounded-3xl cursor-pointer shadow-lg group"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-125"
                  style={{ backgroundImage: `url(${photo.url})` }}
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-angostura-dark/90 via-angostura-dark/10 to-transparent transition-opacity duration-500" />
                <motion.div
                  className="absolute inset-0 bg-angostura-green/20 mix-blend-overlay"
                  animate={{ opacity: isHovered ? 0 : 1 }}
                />

                {/* Content */}
                <div className="absolute inset-0 w-full p-8 flex flex-col justify-end">
                  <motion.div
                    initial={false}
                    animate={{
                      y: isHovered ? 0 : 20,
                      opacity: isHovered ? 1 : 0
                    }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="absolute bottom-8 left-8 right-8 pointer-events-none"
                  >
                    <h4 className="font-serif text-3xl md:text-4xl text-white font-bold mb-4 shadow-sm drop-shadow-lg leading-tight">
                      {photo.title}
                    </h4>
                    <div className="w-16 h-1 bg-angostura-orange rounded-full"></div>
                  </motion.div>

                  {/* Inactive state text - beautifully centered vertically on desktop */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isHovered ? 0 : 1,
                    }}
                    className="absolute bottom-8 left-8 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:[writing-mode:vertical-lr] md:rotate-180 whitespace-nowrap text-white font-sans tracking-widest uppercase text-sm font-bold opacity-80 transition-all duration-500 pointer-events-none"
                  >
                    {photo.title}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
