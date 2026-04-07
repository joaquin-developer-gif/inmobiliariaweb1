"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Luxury Penthouse Buenos Aires"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-transparent to-surface" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center gap-8"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 0.7, letterSpacing: "0.5em" }}
            transition={{ duration: 1.5 }}
            className="text-xs uppercase tracking-[0.5em] text-secondary border-b border-primary/20 pb-4"
          >
            Real Estate de Lujo en Argentina
          </motion.p>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.2] tracking-tight">
            Donde el servicio se convierte en <span className="text-primary italic">experiencia</span>.
          </h1>

          <p className="text-lg md:text-xl text-secondary/80 font-manrope max-w-2xl font-light leading-relaxed">
            Redefiniendo el lujo en Argentina con un enfoque boutique. Cada propiedad es una pieza de colección; cada cliente, nuestro único foco.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-6">
            <motion.a
              href="#properties"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-primary text-surface uppercase font-bold tracking-widest text-sm gold-glow text-center"
            >
              Colección Exclusiva
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 glass border border-primary/30 text-primary uppercase font-bold tracking-widest text-sm"
            >
              Nuestra Historia
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
