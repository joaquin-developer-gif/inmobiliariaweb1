"use client";

import React from "react";
import { Landmark, Instagram, Facebook, Linkedin, Send } from "lucide-react";
import { motion } from "framer-motion";
import { AGENCY_INFO } from "@/lib/data";

const Footer = () => {
  return (
    <footer id="contact" className="bg-surface-container-lowest border-t border-primary/5 px-6 pt-24 pb-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        {/* Newsletter / Contact Prompt */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 bg-surface p-12 lg:p-24 border border-primary/10 rounded-sm gold-glow">
          <div className="max-w-md text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-[1.1] mb-4">
              ¿Buscando lo <span className="text-primary italic">extraordinario</span>?
            </h2>
            <p className="text-secondary/70 font-manrope">
              Suscríbase para recibir acceso prioritario a nuevos lanzamientos y propiedades exclusivas antes que nadie.
            </p>
          </div>
          <div className="w-full max-w-sm flex items-center gap-4 border-b border-primary/30 pb-4">
            <input
              type="email"
              placeholder="Su Correo Electrónico"
              className="bg-transparent border-none outline-none text-foreground flex-grow uppercase tracking-widest text-xs py-2 placeholder:text-secondary/30"
            />
            <button className="text-primary hover:text-foreground transition-colors">
              <Send size={20} />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-surface gold-glow">
                <Landmark size={20} />
              </div>
              <span className="font-serif text-lg tracking-widest text-primary uppercase font-bold">
                Horizonte Propiedades
              </span>
            </div>
            <p className="text-xs text-secondary/50 font-manrope leading-relaxed">
              {AGENCY_INFO.mission.split(".")[0]}. {AGENCY_INFO.slogans.secondary}.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary mb-2">Secciones</h4>
            <a href="#properties" className="text-xs text-secondary/60 hover:text-primary transition-colors uppercase tracking-widest">Propiedades</a>
            <a href="#about" className="text-xs text-secondary/60 hover:text-primary transition-colors uppercase tracking-widest">Ubicaciones</a>
            <a href="#about" className="text-xs text-secondary/60 hover:text-primary transition-colors uppercase tracking-widest">Nosotros</a>
            <a href="#contact" className="text-xs text-secondary/60 hover:text-primary transition-colors uppercase tracking-widest">Privacidad</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary mb-2">Ubicaciones</h4>
            <p className="text-xs text-secondary/60 uppercase tracking-widest">{AGENCY_INFO.address}</p>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary mb-2">Social</h4>
            <div className="flex items-center justify-center md:justify-start gap-6">
              <a href={AGENCY_INFO.socials.instagram}><Instagram size={20} className="text-secondary/60 hover:text-primary cursor-pointer transition-colors" /></a>
              <a href={AGENCY_INFO.socials.facebook}><Facebook size={20} className="text-secondary/60 hover:text-primary cursor-pointer transition-colors" /></a>
              <a href={AGENCY_INFO.socials.linkedin}><Linkedin size={20} className="text-secondary/60 hover:text-primary cursor-pointer transition-colors" /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-primary/5 text-[10px] uppercase tracking-widest text-secondary/40">
          <span>© 2026 Horizonte Propiedades. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1">Diseño por <span className="text-primary opacity-80">JoaquinDevOps</span></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
