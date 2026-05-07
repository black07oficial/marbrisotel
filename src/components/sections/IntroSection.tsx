"use client";

import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

export function IntroSection() {
  return (
    <section id="intro" className="min-h-screen snap-start snap-always py-24 md:py-32 bg-[var(--color-offwhite)] relative z-10 flex items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 w-full max-w-7xl">
        
        {/* Large Header */}
        <div className="mb-12 md:mb-16">
          <AnimatedText
            as="h2"
            text="Escape para o nosso hotel luxuoso em Luanda, Angola."
            className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-[var(--color-primary)] max-w-6xl tracking-tight"
          />
        </div>

        {/* Content Layout */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 lg:gap-24">
          
          {/* Left Side: Large Image */}
          <div className="w-full md:w-[60%] relative">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
              alt="Lobby do Hotel"
              containerClassName="w-full h-[400px] md:h-[600px] shadow-xl"
            />
          </div>

          {/* Right Side: Text, Button and Small Image */}
          <div className="w-full md:w-[40%] flex flex-col justify-between pt-4 md:pt-12">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-[var(--color-primary)] font-medium leading-relaxed text-sm md:text-base mb-8 max-w-md">
                O MarBrisoTel oferece um escape luxuoso com suítes elegantes, um spa de classe mundial, piscina deslumbrante e gastronomia excepcional em um ambiente sereno e majestoso.
              </p>
              <button className="bg-[var(--color-primary)] text-white px-8 py-4 text-[10px] md:text-xs uppercase tracking-widest font-bold hover:bg-opacity-80 transition-colors flex items-center gap-2">
                Saber Mais <span>→</span>
              </button>
            </motion.div>
            
            <div className="mt-12 md:mt-0 flex justify-end h-[180px]">
              {/* Espaço reservado para a imagem flutuante (sticky) que vem do HeroSection */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
