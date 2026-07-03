"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const menuCategories = [
  { id: "laguna", name: "Especiales de la Laguna" },
  { id: "tradicionales", name: "Platos Tradicionales" },
  { id: "casa", name: "Especiales de la Casa" },
  { id: "tierra", name: "Sabores de Nuestra Tierra" },
  { id: "pequenos", name: "Menú Pequeños Navegantes" },
  { id: "picar", name: "Para Picar & Extras" },
  { id: "dulce", name: "Rincón Dulce" },
  { id: "refrescos", name: "Refrescos y Tradición" },
  { id: "bodega", name: "Nuestra Bodega y Cervecería" },
];

const menuItems = {
  laguna: [
    { name: "Carpa Frita Tradicional", description: "El sabor auténtico de nuestros inicios. Servida con arroz graneado, papas y ensalada fresca." },
  ],
  tradicionales: [
    { name: "Cabañitas de Pejerrey", description: "Un plato icónico; creado en nuestras cocinas a mediados de 1980. Una presentación artística que rinde homenaje a las cabañas que rodean la laguna." },
    { name: "Sardinitas", description: "Innovación histórica de Las Gaviotas, seleccionadas y fritas hasta alcanzar el punto perfecto de crocantez." },
    { name: "Pejerrey Clásico", description: "Preparado al momento. Un viaje al sabor original de la Angostura, frito en perol con la técnica de la familia Buendía-Valencia." },
    { name: "Trucha de Altura", description: "Traída de las aguas más puras y cristalinas. Servida frita al punto exacto para resaltar su carne rosada y delicada. Un clásico que nunca falta en nuestra mesa." },
    { name: "Pacú del Oriente", description: "El gigante de nuestros ríos. Una pieza generosa y jugosa, sazonada con nuestra mezcla secreta de especias y dorada hasta obtener una textura irresistible." },
    { name: "Tomatada de Pescado", description: "Una receta de hogar. Pescado fresco cocido lentamente en una base de tomates maduros, cebollas y aromas del valle. Pura tradición en cada bocado." },
  ],
  casa: [
    { name: "Chicharrón de Surubí", description: "Nuestra especialidad dorada al perol. Homenaje a uno de los platos icónico de nuestra llajta." },
    { name: "Filete de Trucha", description: "Filetes para un estilo de vida más ligero cocidos a la plancha en una emulsión de mantequilla." },
    { name: "Milanesa de Surubí", description: "Filetes seleccionados de carne blanca, preparados con un rebozado dorado y ligero que preserva toda su jugosidad. Una opción suave y equilibrada, ideal para quienes buscan el sabor más puro de la laguna con un toque artesanal." },
    { name: "Trucha Criolla", description: "La estrella con un toque ancestral recordando como nos servían los abuelos." },
  ],
  tierra: [
    { name: "A la Parrilla ... Pacú", description: "Entero, saludable, delicioso pescado tropical." },
    { name: "Ceviche", description: "Nuestra interpretación de este clásico. Pescado fresco marinado en limones jugosos, cebolla morada y el toque justo de picante. Frescura marina en el corazón de la Angostura." },
    { name: "Res... Pique Macho", description: "Nuestra suculenta versión del clásico cochabambino, como solo lo disfrutaras aquí, en tu casa." },
    { name: "Charque", description: "Carne de res seleccionada, deshidratada y frita con maestría para lograr esa textura crocante única." },
  ],
  pequenos: [
    { name: "Pipoñitas", description: "Especial para los pequeños navegantes. Deliciosos pedazos de filete de pescado crocantes, con papas fritas y jugo dentro un hermoso cono." },
  ],
  picar: [
    { name: "Mote con Quesillo o K'allu", description: "Granos seleccionados de maíz o habas tiernas cocidas en su punto, acompañados de nuestro auténtico quesillo valluno o k'allu. La sencillez de lo nuestro en un bocado." },
    { name: "Porción de Papas Fritas", description: "Para completar el gusto." },
    { name: "Porción de Arroz Graneado", description: "Para completar el gusto." },
    { name: "Quesillo Valluno Extra", description: "Para completar el gusto." },
    { name: "Ensalada de la Huerta", description: "Para completar el gusto." },
    { name: "Porción de Mote (Haba o Maíz)", description: "Para completar el gusto." },
  ],
  dulce: [
    { name: "Selección de Postres", description: "Deléitese con nuestra selección de helados, gelatinas, flanes y postres del día para cerrar su visita con broche de oro." },
  ],
  refrescos: [
    { name: "Jugos del Valle", description: "La frescura de nuestra tierra en su mesa." },
    { name: "Jugo Natural de Temporada", description: "Preparado en casa con las mejores frutas de la estación (disponible en vaso o jarra)." },
    { name: "Gaseosas", description: "Coca-Cola, Fanta, Sprite, Ginger ale, Agua tónica, Agua." },
  ],
  bodega: [
    { name: "Vinos", description: "Una selección especial. Tinto, Blancos, Semi dulces." },
    { name: "Sangría Las Gaviotas", description: "Nuestra receta especial (copa o jarra)." },
    { name: "Garapiña Tradicional", description: "El sabor de Cochabamba en balón o jarra." },
    { name: "Clásicos", description: "Singani, Ron y Fernet (disponibles por vaso, jarra o botella)." },
    { name: "Cervezas Nacionales", description: "Taquiña, Huari, Paceña y Bicervecina." },
    { name: "Cervezas Internacionales", description: "Corona y Heineken (disponibles individualmente o en balde de 6 para disfrutar entre amigos)." },
  ],
};

export default function DigitalMenu() {
  const [activeCategory, setActiveCategory] = useState("tradicionales");

  return (
    <section id="menu" className="py-24 bg-angostura-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold mb-4">
            Nuestro Menú
          </h2>
          <h3 className="font-serif text-4xl md:text-5xl text-angostura-dark font-bold">
            Delicias a la Carta
          </h3>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={clsx(
                "px-6 py-2 rounded-full font-sans text-sm uppercase tracking-wider transition-all duration-300",
                activeCategory === category.id
                  ? "bg-angostura-orange text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 hover:text-angostura-dark border border-gray-200"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items List */}
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl border border-gray-100 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-serif text-xl font-bold text-angostura-dark">{item.name}</h4>
                  </div>
                  <p className="font-sans text-gray-500 text-sm">{item.description}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>


      </div>
    </section>
  );
}
