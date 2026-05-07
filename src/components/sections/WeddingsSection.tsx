"use client";

import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

export function WeddingsSection() {
  return (
    <section id="weddings" className="min-h-screen py-24 md:py-32 bg-[var(--color-primary)] relative flex items-center justify-center overflow-hidden snap-start snap-always">
      
      <div className="container mx-auto px-6 md:px-12 w-full max-w-7xl relative min-h-[800px] flex items-center justify-center">
        
        {/* Mobile Layout */}
        <div className="flex flex-col md:hidden items-center text-center gap-8 z-20">
          <AnimatedText
            as="h2"
            text="Palace Weddings in Luxury"
            className="font-serif text-5xl text-white tracking-tight justify-center"
          />
          <AnimatedImage
            src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Casamento"
            containerClassName="w-full aspect-square"
            delay={0.2}
          />
          <p className="text-white/80 text-[10px] uppercase tracking-widest leading-loose max-w-xs">
            A wedding is a monumental event, deserving of a truly magnificent setting.
          </p>
          <button className="bg-[#EBD5B3] text-[var(--color-primary)] px-8 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center gap-2">
            DISCOVER MORE <span>→</span>
          </button>
        </div>

        {/* Desktop Layout (Scattered) */}
        <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
          
          {/* Small Image (Left) */}
          <div className="absolute left-[5%] top-1/2 -translate-y-1/2 w-[22%] max-w-[250px] aspect-[4/5] z-10 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Couple"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.2}
            />
          </div>

          {/* Text Content (Center) */}
          <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center z-30 pointer-events-auto w-full max-w-2xl">
            <AnimatedText
              as="h2"
              text={"Palace Weddings\nin Luxury"}
              className="font-serif text-6xl lg:text-[6.5rem] text-white mb-6 tracking-tight leading-[1] whitespace-pre-line justify-center w-full"
            />
            <p className="text-white/80 text-[9px] lg:text-[10px] uppercase tracking-widest leading-loose max-w-[400px] mb-8 text-center mx-auto">
              A wedding is a monumental event, deserving of a truly magnificent setting.
            </p>
            <button className="bg-[#EBD5B3] text-[var(--color-primary)] px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center gap-2 cursor-pointer mx-auto">
              DISCOVER MORE <span>→</span>
            </button>
          </div>

          {/* Small Image (Top Right) */}
          <div className="absolute right-[10%] top-[15%] w-[18%] max-w-[200px] aspect-[3/4] z-10 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Floral Decor"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.4}
            />
          </div>

          {/* Large Image (Bottom Center-Right) */}
          <div className="absolute left-[55%] bottom-[5%] w-[35%] max-w-[400px] aspect-square z-20 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Floral Arch"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.6}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
