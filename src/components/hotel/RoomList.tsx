"use client";

import { motion } from "framer-motion";
import { Coffee, Tv, Waves, Bath, Car, Mountain } from "lucide-react";

const rooms = [
  {
    id: 1,
    title: "Habitación Individual",
    description: "El espacio perfecto para la desconexión y el descanso. Diseñada para el viajero que busca un refugio privado de paz y tranquilidad. Ya sea que nos visite para relajarse o para concentrarse, esta habitación le ofrece un ambiente cálido y acogedor con todas las comodidades que necesita. Disfrute de su propio espacio mientras se maravilla con las hermosas vistas panorámicas hacia la laguna o la serranía, el escenario ideal para recargar energías.",
    image: "/images/hotel/room-1.jpg",
  },
  {
    id: 2,
    title: "Habitación Matrimonial",
    description: "Un ambiente íntimo para una escapada inolvidable. El lugar ideal para parejas que desean salir de la rutina y disfrutar de la naturaleza. Esta habitación está pensada para brindar una experiencia romántica y confortable, cuidando cada detalle para su máximo descanso. Despierte junto a esa persona especial con la refrescante brisa de la laguna o la imponente vista de la serranía, todo enmarcado en la tranquilidad absoluta que nos caracteriza.",
    image: "/images/hotel/room-2.jpg",
  },
  {
    id: 3,
    title: "Habitación Familiar",
    description: "Comodidad y amplitud para crear recuerdos con los que más quieres. Sabemos lo importante que es viajar en familia, por eso hemos creado este espacio amplio y luminoso donde todos podrán descansar plácidamente. Esta habitación ofrece la distribución perfecta para compartir momentos únicos sin renunciar al confort. Relájense juntos después de un día de actividades y disfruten de nuestras espectaculares vistas a la laguna o a la serranía, sintiéndose como en casa pero rodeados de naturaleza.",
    image: "/images/hotel/room-3.jpg",
  }
];

const commonAmenities = [
  { icon: <Coffee size={24} />, label: "Desayuno Incluido" },
  { icon: <Waves size={24} />, label: "Piscina" },
  { icon: <Bath size={24} />, label: "Baño Privado" },
  { icon: <Car size={24} />, label: "Parqueo" },
  { icon: <Tv size={24} />, label: "TV Cable" },
  { icon: <Mountain size={24} />, label: "Vista Panorámica" },
];

export default function RoomList() {
  return (
    <section id="habitaciones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold mb-4"
          >
            Alojamiento de Lujo
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-angostura-dark font-bold mb-6"
          >
            Nuestras Habitaciones
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 font-sans text-base leading-relaxed"
          >
            En Hotel Angostura, todas nuestras habitaciones están diseñadas para garantizar su máximo confort. Sin importar la opción que elija, disfrutará de nuestro estándar de comodidades exclusivas, una tranquilidad inigualable y vistas privilegiadas, ya sea hacia las aguas de la laguna o hacia nuestra hermosa serranía.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group flex flex-col bg-angostura-cream rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-72 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${room.image})` }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="font-serif text-2xl text-angostura-dark font-bold mb-3 group-hover:text-angostura-green transition-colors">
                  {room.title}
                </h4>
                <p className="font-sans text-gray-600 text-sm leading-relaxed flex-grow">
                  {room.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Common Amenities Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-angostura-cream rounded-xl p-10 md:p-14 shadow-md max-w-5xl mx-auto border border-gray-100"
        >
          <div className="text-center mb-10">
            <h4 className="font-serif text-2xl md:text-3xl text-angostura-dark font-bold mb-4">
              Comodidades Exclusivas Incluidas
            </h4>
            <p className="text-gray-600 font-sans max-w-2xl mx-auto">
              Diseñamos cada detalle para tu máximo confort. Todas nuestras habitaciones están equipadas con los siguientes servicios de cortesía:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {commonAmenities.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-angostura-orange border border-gray-50">
                  {item.icon}
                </div>
                <span className="font-sans text-sm text-gray-700 font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Global CTA */}
          <div className="text-center border-t border-gray-200 pt-10">
            <div className="text-center">
              <a 
                href="https://wa.me/59179382971?text=Hola,%20quisiera%20consultar%20disponibilidad%20de%20habitaciones"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-12 py-4 border-2 border-angostura-green text-angostura-green font-sans text-sm uppercase tracking-widest font-bold hover:bg-angostura-green hover:text-white transition-all duration-300"
              >
                <span>Consultar Disponibilidad</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
