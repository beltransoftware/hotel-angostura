"use client";

 
import { motion } from "framer-motion";

export default function HistoryRestaurant() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section 1: Historia y Legado */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 space-y-6"
          >
            <h2 className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold">Historia y Legado</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-angostura-dark font-bold leading-tight">
              Del Agua al Perol
            </h3>
            <div className="font-sans text-gray-600 space-y-4 leading-relaxed text-lg">
              <p>
                Don Wilfredo Buendía Herbas y Doña Martha Valencia inauguran el primer restaurante de la zona. Los primeros platos de pescado fueron la Carpa y el Pejerrey. Se atendía al aire libre, la comida era cocinada en fogón a leña, y los pescados eran fritos al momento que el cliente los solicitaba, quien tenía que esperar con su plato vacío al lado del perol.
              </p>
              <div className="bg-angostura-cream p-6 border-l-4 border-angostura-orange rounded-r-lg mt-6 shadow-sm">
                <p className="italic text-angostura-dark font-serif text-xl">
                  &quot;Iniciamos nuestra historia en 1976 con una infraestructura rústica de piedra y adobe, donde el comensal elegía su pez directamente del estanque.&quot;
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative w-full h-[280px] sm:h-[350px] lg:h-[400px]"
          >
            <img 
              src="/images/restaurant/history-1.jpg" 
              alt="Historia de Las Gaviotas" 
              className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-angostura-orange rounded-sm -z-10" />
          </motion.div>
        </div>

        {/* Section 2: Visitas Ilustres */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 space-y-6"
          >
            <h2 className="text-angostura-orange uppercase tracking-[0.2em] text-sm font-semibold">Medio Siglo de Encuentros</h2>
            <h3 className="font-serif text-3xl md:text-4xl text-angostura-dark font-bold leading-tight">
              Punto de Encuentro para la Historia
            </h3>
            <div className="font-sans text-gray-600 space-y-4 leading-relaxed">
              <p className="text-lg font-medium text-angostura-dark">
                &quot;A lo largo de cinco décadas, nuestras mesas han sido punto de encuentro para la historia, la política y el arte de nuestro país.&quot;
              </p>
              <p>Hemos tenido el privilegio de servir a personalidades que marcaron el rumbo de Bolivia:</p>
              <ul className="space-y-3">
                <li><strong className="text-angostura-green">Líderes y Mandatarios:</strong> Gral. Padilla, Gral. Vildoso, Gral. Hugo Banzer, Gonzalo Sánchez de Lozada, Dr. Jaime Paz Zamora y Evo Morales.</li>
                <li><strong className="text-angostura-green">Letras y Cultura:</strong> El célebre escritor Don Jesús Lara y el cronista Don Ramón Rocha Monroy, quien inmortalizó nuestro servicio con su artículo <em>“Buen día con Buendía”</em>.</li>
                <li><strong className="text-angostura-green">Arte y Cine:</strong> Nuestros paisajes e infraestructura han sido el escenario elegido para la grabación de múltiples videos musicales y producciones cinematográficas nacionales e internacionales.</li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative w-full h-[280px] sm:h-[350px] lg:h-[450px]"
          >
            <div className="absolute inset-0 bg-angostura-dark rounded-sm flex items-center justify-center overflow-hidden">
               {/* This can be a placeholder for the historical photos provided in the PDF */}
               <img src="/images/restaurant/dish-1.jpg" alt="Visitas Ilustres" className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-angostura-green rounded-sm -z-10" />
          </motion.div>
        </div>

        {/* Section 3: Cabaña Flotante & Actividades */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-gray-100">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-angostura-cream p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <h4 className="font-serif text-2xl text-angostura-dark font-bold mb-4">Nuestra Joya en la Laguna</h4>
            <p className="text-angostura-orange font-semibold mb-3">&quot;La Primera Cabaña Restaurante Flotante (Desde 2000)&quot;</p>
            <p className="text-gray-600 font-sans leading-relaxed">
              Disfrute del sabor de nuestra tradición mientras flota sobre las aguas de la Angostura. Un ambiente único que se ha convertido en el corazón y símbolo de la laguna.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <h4 className="font-serif text-2xl text-angostura-dark font-bold mb-4">Aventuras en el Agua</h4>
            <p className="text-gray-600 font-sans leading-relaxed">
              Recorra toda la extensión de la Angostura en nuestras lanchas seguras. Ideal para parejas y familias que buscan un momento de paz y ejercicio suave en el agua. También encontrarás diversión moderna para los más jóvenes y aventureros, junto con adrenalina pura para grupos de amigos.
            </p>
          </motion.div>
        </div>

        {/* Section 4: El Destino Gastronómico (User's specific text) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-angostura-dark text-white p-10 md:p-16 rounded-[3rem] text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-angostura-green/20 to-angostura-orange/20 blur-xl"></div>
          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            <h3 className="font-serif text-3xl md:text-5xl font-black text-angostura-orange">
              EL DESTINO GASTRONÓMICO DE LA ANGOSTURA
            </h3>
            <p className="text-xl md:text-2xl font-serif italic text-gray-200">
              &quot;Reserve su mesa o evento especial&quot;
            </p>
            <p className="font-sans text-lg text-gray-300 leading-relaxed">
              Atendemos con gusto todos los días, de <strong className="text-white">10:00 a 18:00</strong>. Disponibilidad total para la organización de eventos sociales, grabaciones y celebraciones familiares en nuestros exclusivos ambientes.
            </p>
            <div className="pt-6">
              <a 
                href="#reserva" 
                className="inline-block px-8 py-4 bg-angostura-orange text-white font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-angostura-orange transition-all duration-300 shadow-[0_0_15px_rgba(230,92,0,0.4)]"
              >
                Planificar mi Evento
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
