"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const baseFrontImages = [
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1000&q=80"
];
// Duplicate images enough times so that one set spans more than the largest screen width
const frontImages = [...baseFrontImages, ...baseFrontImages, ...baseFrontImages, ...baseFrontImages];

const baseBackImages = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
];
const backImages = [...baseBackImages, ...baseBackImages, ...baseBackImages, ...baseBackImages];

export function SuitesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const frontMarqueeRef = useRef<HTMLDivElement>(null);
  const backMarqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (frontMarqueeRef.current) {
      gsap.to(frontMarqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 40,
        repeat: -1
      });
    }
    
    if (backMarqueeRef.current) {
      gsap.to(backMarqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 80, // Slower for depth parallax
        repeat: -1
      });
    }
  }, { scope: containerRef });

  return (
    <section id="suites" ref={containerRef} className="min-h-screen py-24 md:py-32 bg-[var(--color-primary)] text-[var(--color-sand)] overflow-hidden flex flex-col justify-center relative">
      <div className="container mx-auto px-6 md:px-12 w-full text-center mb-16 md:mb-24 relative z-20">
        <AnimatedText
          as="h2"
          text="Suites and Rooms"
          className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 justify-center"
        />
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto font-light text-sm md:text-base opacity-80 leading-relaxed"
        >
          O MarBrisoTel, em Luanda, abrange 64 hectares de jardins exuberantes com acomodações luxuosas, alta gastronomia e 72.000 pés quadrados de espaço para eventos, oferecendo amenidades inigualáveis para viajantes exigentes.
        </motion.p>
      </div>

      <div className="w-full relative flex items-center h-[400px] md:h-[650px] overflow-hidden pointer-events-none">
        
        {/* Background Marquee (Slower, smaller, faded) */}
        <div className="absolute inset-0 flex items-center justify-center z-0 opacity-40">
          <div ref={backMarqueeRef} className="flex w-max items-center">
            <div className="flex items-center">
              {backImages.map((src, i) => (
                <div key={`back-a-${i}`} className="relative overflow-hidden shrink-0 shadow-xl w-[150px] h-[200px] md:w-[220px] md:h-[300px] mr-16 md:mr-32">
                  <img src={src} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex items-center">
              {backImages.map((src, i) => (
                <div key={`back-b-${i}`} className="relative overflow-hidden shrink-0 shadow-xl w-[150px] h-[200px] md:w-[220px] md:h-[300px] mr-16 md:mr-32">
                  <img src={src} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Foreground Marquee (Faster, larger, opaque) */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-auto">
          <div ref={frontMarqueeRef} className="flex w-max items-center">
            <div className="flex items-center">
              {frontImages.map((src, i) => (
                <div key={`front-a-${i}`} className="relative overflow-hidden shrink-0 shadow-2xl w-[250px] h-[350px] md:w-[400px] md:h-[550px] hover:scale-[1.02] transition-transform duration-700 cursor-pointer mr-24 md:mr-48">
                  <img src={src} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex items-center">
              {frontImages.map((src, i) => (
                <div key={`front-b-${i}`} className="relative overflow-hidden shrink-0 shadow-2xl w-[250px] h-[350px] md:w-[400px] md:h-[550px] hover:scale-[1.02] transition-transform duration-700 cursor-pointer mr-24 md:mr-48">
                  <img src={src} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
