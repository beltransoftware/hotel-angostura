"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Calendar, Users, Mail, Phone, User } from "lucide-react";

export default function BookingSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    fecha: "",
    huespedes: "2 Personas",
    mensaje: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aquí defines tu número personal de WhatsApp (incluyendo código de país, ej. 591 para Bolivia)
    const phoneNumber = "59179382971"; 
    
    const message = `*NUEVA SOLICITUD DE RESERVA (HOTEL)*%0A%0A` +
      `*Nombre:* ${formData.nombre}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Teléfono:* ${formData.telefono}%0A` +
      `*Fecha de Llegada:* ${formData.fecha}%0A` +
      `*Huéspedes:* ${formData.huespedes}%0A` +
      `*Mensaje:* ${formData.mensaje ? formData.mensaje : 'N/A'}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contacto" className="py-32 relative overflow-hidden bg-white">
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 opacity-[0.03]">
        <h2 className="font-serif text-[15vw] font-black tracking-tighter text-angostura-dark whitespace-nowrap">ANGOSTURA</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-angostura-green font-bold uppercase tracking-[0.2em] text-xs mb-4"
          >
            <div className="w-8 h-[2px] bg-angostura-green"></div>
            <span>Tu Estancia</span>
            <div className="w-8 h-[2px] bg-angostura-green"></div>
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-angostura-dark font-black"
          >
            Consultar Disponibilidad
          </motion.h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-angostura-cream p-8 md:p-12 rounded-[2rem] shadow-2xl border border-angostura-green/10"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Nombre Completo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <input required type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="w-full bg-white pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark" placeholder="Ej. Juan Pérez" />
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark" placeholder="correo@ejemplo.com" />
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Teléfono / WhatsApp</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <input required type="tel" name="telefono" value={formData.telefono} onChange={handleChange} className="w-full bg-white pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark" placeholder="+591 70000000" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative group">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Fecha de Llegada</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-angostura-orange transition-colors" size={20} />
                  <input required type="date" name="fecha" value={formData.fecha} onChange={handleChange} className="w-full bg-white pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark" />
                </div>
              </div>
              <div className="relative group">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Huéspedes</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-angostura-orange transition-colors" size={20} />
                  <select name="huespedes" value={formData.huespedes} onChange={handleChange} className="w-full bg-white pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark appearance-none">
                    <option>1 Persona</option>
                    <option>2 Personas</option>
                    <option>3 Personas</option>
                    <option>4+ Personas</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Mensaje Especial (Opcional)</label>
              <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} rows={4} className="w-full bg-white p-4 rounded-xl border-none focus:ring-2 focus:ring-angostura-orange outline-none shadow-sm transition-shadow text-angostura-dark resize-none" placeholder="¿Algún requerimiento especial?"></textarea>
            </div>

            <div className="md:col-span-2 flex justify-center mt-4">
              <button type="submit" className="group flex items-center justify-center gap-3 bg-angostura-green text-white px-12 py-5 rounded-full uppercase tracking-widest text-sm font-bold shadow-lg hover:shadow-[0_0_30px_rgba(45,106,79,0.5)] hover:scale-105 transition-all duration-300">
                <span>Enviar Solicitud a WhatsApp</span>
                <Send size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
