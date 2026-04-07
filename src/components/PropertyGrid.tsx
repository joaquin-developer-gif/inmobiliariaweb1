"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Maximize2, MapPin } from "lucide-react";
import { PROPERTIES } from "@/lib/data";

const PropertyCard = ({ property, index }: { property: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden bg-surface-container-low border border-primary/10 transition-all hover:border-primary/40"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        {/* Label Overlays (Glassmorphism) */}
        <div className="absolute top-4 right-4 glass px-3 py-1 rounded-sm text-[10px] uppercase tracking-widest text-primary border border-primary/20">
          {property.type}
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-secondary text-xs uppercase tracking-widest">
            <MapPin size={12} className="text-primary" />
            {property.neighborhood}
          </div>
          <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
            {property.title}
          </h3>
        </div>
      </div>

      {/* Details Box */}
      <div className="p-6 flex items-center justify-between border-t border-primary/10">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-tighter text-secondary/60">Inversión</span>
          <span className="text-xl font-serif text-primary">{property.price}</span>
        </div>
        <div className="flex flex-col items-end gap-1 text-secondary/60">
           <div className="flex items-center gap-1">
             <Maximize2 size={14} />
             <span className="text-xs">{property.area}</span>
           </div>
           <div className="flex gap-1">
              {property.features.slice(0, 1).map((f: string) => (
                <span key={f} className="text-[10px] uppercase tracking-tighter text-primary/70">{f}</span>
              ))}
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const PropertyGrid = () => {
  // Only displaying 3 properties for which we have generated images
  const displayProperties = PROPERTIES.slice(0, 3);

  return (
    <section id="properties" className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-primary/10 pb-12">
          <div className="max-w-xl">
             <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
               Colección de <span className="text-primary italic">Autor</span>
             </h2>
             <p className="text-secondary/70 font-manrope leading-relaxed">
               Una selección curada de las residencias más exclusivas de Argentina, 
               donde el diseño arquitectónico se encuentra con el confort absoluto.
             </p>
          </div>
          <button className="text-primary uppercase tracking-widest text-xs border-b border-primary pb-1 hover:text-foreground hover:border-foreground transition-all">
            Descargar Catálogo PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGrid;
