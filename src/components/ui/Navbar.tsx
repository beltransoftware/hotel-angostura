"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hotel Angostura", href: "/" },
    { name: "Restaurante", href: "/restaurante" },
  ];

  const isDarkBg = isScrolled || isMobileMenuOpen;

  return (
    <nav
      className={clsx(
        "fixed w-full z-50 transition-all duration-300 ease-in-out",
        isDarkBg
          ? "bg-angostura-dark-green/95 backdrop-blur-md text-white shadow-lg py-4"
          : "bg-transparent text-white py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl tracking-wide font-bold">
            <span className={clsx(isDarkBg ? "text-angostura-orange" : "text-white")}>
              HOTEL
            </span>{" "}
            ANGOSTURA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
               
                className={clsx(
                  "font-sans text-sm uppercase tracking-widest transition-colors hover:text-angostura-orange",
                  pathname === link.href ? "text-angostura-orange font-semibold" : ""
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href={pathname === "/restaurante" ? "#reserva" : "#contacto"}
              className="px-6 py-2 border border-angostura-orange text-angostura-orange hover:bg-angostura-orange hover:text-white transition-colors uppercase text-sm tracking-widest font-sans"
            >
              Contactar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-angostura-orange transition-colors"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú principal"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-angostura-dark-green border-t border-angostura-dark-green"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={clsx(
                    "block font-sans text-lg uppercase tracking-widest transition-colors",
                    pathname === link.href ? "text-angostura-orange" : "text-white hover:text-angostura-orange"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href={pathname === "/restaurante" ? "#reserva" : "#contacto"}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-block mt-4 px-6 py-3 bg-angostura-orange text-white text-center transition-colors uppercase text-sm tracking-widest font-sans"
              >
                Contactar
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
