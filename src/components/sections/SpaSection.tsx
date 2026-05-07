"use client";

import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

export function SpaSection() {
  return (
    <section id="spa" className="min-h-screen py-24 md:py-32 bg-[var(--color-primary)] relative flex items-center justify-center overflow-hidden snap-start snap-always">
      
      <div className="container mx-auto px-6 md:px-12 w-full max-w-7xl relative min-h-[700px] flex items-center justify-center">
        
        {/* Mobile Layout */}
        <div className="flex flex-col md:hidden items-center text-center gap-8 z-20">
          <AnimatedText
            as="h2"
            text="Wellness & Spa"
            className="font-serif text-5xl text-white tracking-tight"
          />
          <AnimatedImage
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Spa Exterior"
            containerClassName="w-full aspect-[4/5]"
            delay={0.2}
          />
          <p className="text-white/80 text-[10px] uppercase tracking-widest leading-loose max-w-xs">
            O spa no MarBrisoTel oferece tratamentos luxuosos para equilíbrio e serenidade. Alinhamento e tranquilidade no coração de Luanda.
          </p>
          <button className="bg-[#EBD5B3] text-[var(--color-primary)] px-8 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center gap-2">
            BOOKING NOW <span>→</span>
          </button>
        </div>

        {/* Desktop Layout (Scattered) */}
        <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
          
          {/* Main Large Image (Left) */}
          <div className="absolute left-[5%] top-1/2 -translate-y-1/2 w-[35%] max-w-[400px] aspect-[4/5] z-10 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Spa Pool"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.2}
            />
          </div>

          {/* Text Content (Center/Right) */}
          <div className="absolute left-[45%] top-1/2 -translate-y-1/2 flex flex-col items-start z-20 pointer-events-auto max-w-lg">
            <AnimatedText
              as="h2"
              text="Wellness & Spa"
              className="font-serif text-7xl lg:text-[7rem] text-white mb-6 tracking-tight leading-[0.9]"
            />
            <p className="text-white/80 text-[9px] lg:text-[10px] uppercase tracking-widest leading-loose max-w-[400px] mb-8">
              O spa no MarBrisoTel oferece tratamentos luxuosos para equilíbrio e serenidade. Alinhamento e tranquilidade no coração de Luanda.
            </p>
            <button className="bg-[#EBD5B3] text-[var(--color-primary)] px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center gap-2 cursor-pointer">
              BOOKING NOW <span>→</span>
            </button>
          </div>

          {/* Small Image (Top Right) */}
          <div className="absolute right-[5%] top-[10%] w-[20%] max-w-[250px] aspect-[4/3] z-10 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Spa Treatment"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.4}
            />
          </div>

          {/* Small Image (Bottom Right) */}
          <div className="absolute right-[25%] bottom-[5%] w-[18%] max-w-[220px] aspect-[3/4] z-10 pointer-events-auto">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Health Club"
              containerClassName="w-full h-full shadow-2xl"
              delay={0.6}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
