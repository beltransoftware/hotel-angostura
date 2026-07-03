"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function FloatingContact() {
  const pathname = usePathname();
  const isRestaurant = pathname?.startsWith('/restaurante');
  const phoneNumber = isRestaurant ? "59170727912" : "59179382971";

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative group">
        <div className="absolute -inset-1 bg-[#25D366] rounded-full opacity-50 blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
        <a
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>
    </motion.div>
  );
}
