"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { AGENCY_INFO } from "@/lib/data";

const AboutUs = () => {
  return (
    <section id="about" className="py-24 px-6 bg-surface-container-lowest overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        {/* Left: Image with Overlays */}
        <div className="relative w-full md:w-1/2 flex items-center justify-center">
          <div className="relative aspect-[3/4] w-full max-w-md gold-glow rounded-sm overflow-hidden">
            <Image
              src="/recoleta.png" // We'll keep this as a generic luxury shot for now
              alt="Horizonte Propiedades Office"
              fill
              className="object-cover"
            />
            {/* Minimalist Glass Card Overlay */}
            <div className="absolute -bottom-10 -right-10 md:-right-20 glass p-8 border border-primary/20 hidden lg:block max-w-xs">
              <span className="text-4xl font-serif text-primary block mb-2">50+</span>
              <span className="text-xs uppercase tracking-widest text-secondary/60">Años de trayectoria y calidad humana</span>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Nuestra Identidad</span>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-serif text-foreground leading-[1.1]">
              Redefiniendo el <span className="text-primary italic">estándar</span> del real estate.
            </h2>
            <p className="text-lg text-secondary/70 font-manrope leading-relaxed">
              {AGENCY_INFO.slogans.primary}. {AGENCY_INFO.slogans.secondary}.
            </p>
            <p className="text-secondary/60 font-manrope font-light leading-relaxed">
              {AGENCY_INFO.mission}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-primary/10">
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-serif text-primary">Puerto Madero</span>
              <span className="text-xs text-secondary/40 uppercase tracking-widest">Sede Alicia Moreau de Justo</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-serif text-primary">Global Network</span>
              <span className="text-xs text-secondary/40 uppercase tracking-widest">Conectando con el Mundo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
