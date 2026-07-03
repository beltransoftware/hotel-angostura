"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Utensils, Calendar, Clock, Users, Phone, User } from "lucide-react";

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    fecha: "",
    hora: "",
    comensales: "2 Personas",
    detalles: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aquí defines tu número personal de WhatsApp (incluyendo código de país, ej. 591 para Bolivia)
    const phoneNumber = "59170727912"; 
    
    const message = `*NUEVA SOLICITUD DE RESERVA (RESTAURANTE)*%0A%0A` +
      `*A nombre de:* ${formData.nombre}%0A` +
      `*Teléfono:* ${formData.telefono}%0A` +
      `*Fecha:* ${formData.fecha}%0A` +
      `*Hora:* ${formData.hora}%0A` +
      `*Comensales:* ${formData.comensales}%0A` +
      `*Detalles Especiales:* ${formData.detalles ? formData.detalles : 'Ninguno'}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="reserva" className="py-32 relative overflow-hidden bg-angostura-dark">
      {/* Background Watermark and Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 opacity-5">
        <h2 className="font-serif text-[12vw] font-black tracking-tighter text-white whitespace-nowrap">LAS GAVIOTAS</h2>
      </div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-angostura-orange/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-angostura-green/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-angostura-orange font-bold uppercase tracking-[0.2em] text-xs mb-4"
          >
            <div className="w-8 h-[2px] bg-angostura-orange"></div>
            <span>Tu Mesa Te Espera</span>
            <div className="w-8 h-[2px] bg-angostura-orange"></div>
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-white font-black"
          >
            Reservar Mesa
          </motion.h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-2xl border border-white/10"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Nombre a cargo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <input required type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="w-full bg-black/20 pl-12 pr-4 py-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white placeholder-gray-500" placeholder="Ej. Ana Suárez" />
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Celular de Contacto</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <input required type="tel" name="telefono" value={formData.telefono} onChange={handleChange} className="w-full bg-black/20 pl-12 pr-4 py-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white placeholder-gray-500" placeholder="+591 70000000" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative group">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Fecha</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-angostura-orange transition-colors" size={20} />
                  <input required type="date" name="fecha" value={formData.fecha} onChange={handleChange} className="w-full bg-black/20 pl-12 pr-4 py-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white [color-scheme:dark]" />
                </div>
              </div>
              <div className="relative group">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Hora</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-angostura-orange transition-colors" size={20} />
                  <input required type="time" name="hora" value={formData.hora} onChange={handleChange} className="w-full bg-black/20 pl-12 pr-4 py-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white [color-scheme:dark]" />
                </div>
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Comensales</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-angostura-orange transition-colors" size={20} />
                <select name="comensales" value={formData.comensales} onChange={handleChange} className="w-full bg-black/20 pl-12 pr-4 py-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white appearance-none">
                  <option className="bg-angostura-dark">2 Personas</option>
                  <option className="bg-angostura-dark">3 - 4 Personas</option>
                  <option className="bg-angostura-dark">5 - 8 Personas</option>
                  <option className="bg-angostura-dark">Mesa Grande (8+)</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2 relative group">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Detalles Especiales (Cumpleaños, Alergias, etc.)</label>
              <textarea name="detalles" value={formData.detalles} onChange={handleChange} rows={3} className="w-full bg-black/20 p-4 rounded-xl border border-white/10 focus:border-angostura-orange outline-none shadow-sm transition-colors text-white resize-none" placeholder="Opcional"></textarea>
            </div>

            <div className="md:col-span-2 flex justify-center mt-4">
              <button type="submit" className="group flex items-center justify-center gap-3 bg-angostura-orange text-white px-12 py-5 rounded-full uppercase tracking-widest text-sm font-bold shadow-lg hover:shadow-[0_0_30px_rgba(230,92,0,0.5)] hover:scale-105 transition-all duration-300">
                <span>Enviar Reserva a WhatsApp</span>
                <Utensils size={18} className="transform group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
