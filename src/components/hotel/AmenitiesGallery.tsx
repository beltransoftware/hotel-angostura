"use client";

import { motion } from "framer-motion";

const amenities = [
  {
    title: "Calidad Gastronomica",
    image: "/images/hotel/amenity-1.jpg",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
  },
  {
    title: "Piscina Al Aire Libre",
    image: "/images/hotel/amenity-2.jpg",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Fogata",
    image: "/images/hotel/amenity-3.jpg",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Eventos Intimos",
    image: "/images/hotel/amenity-4.jpg",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
  }
];

export default function AmenitiesGallery() {
  return (
    <section className="py-24 bg-angostura-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold mb-4"
            >
              Instalaciones
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-bold"
            >
              Espacios para el Alma
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 font-sans mt-6 md:mt-0 max-w-sm md:text-right text-sm"
          >
            Disfruta de nuestras áreas comunes diseñadas para integrarse armoniosamente con el paisaje de Cochabamba.
          </motion.p>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`relative group overflow-hidden rounded-3xl shadow-xl ${item.colSpan} ${item.rowSpan}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-angostura-dark/90 via-angostura-dark/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="font-serif text-3xl font-bold text-white drop-shadow-md">{item.title}</h4>
                <div className="w-16 h-1 bg-angostura-orange mt-4 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
