"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

const diningImages = [
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
];

export function DiningSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringSection, setIsHoveringSection] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % diningImages.length);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    if (isHoveringSection) {
      window.addEventListener("mousemove", handleMouseMove);
    }
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHoveringSection]);

  const progressPercentage = ((currentIndex + 1) / diningImages.length) * 100;

  return (
    <section 
      id="dining" 
      className="min-h-screen snap-start snap-always py-24 md:py-32 bg-[var(--color-nude)] relative flex items-center justify-center cursor-none overflow-hidden"
      onMouseEnter={() => setIsHoveringSection(true)}
      onMouseLeave={() => setIsHoveringSection(false)}
    >
      {/* Custom Cursor */}
      <AnimatePresence>
        {isHoveringSection && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-0 left-0 w-6 h-6 rounded-full bg-[var(--color-primary)] pointer-events-none z-50 mix-blend-difference"
            style={{ x: mousePos.x - 12, y: mousePos.y - 12 }}
          />
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 md:px-12 w-full max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="w-full md:w-[45%] flex flex-col justify-between pt-8 md:pt-16 pb-4 md:pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }} // Changed to true to prevent reloading on state change
              transition={{ duration: 0.8 }}
            >
              <AnimatedText
                once={true} // Changed to true to prevent text reloading on state change
                as="h2"
                text={"Elegância no Coração da Gastronomia"}
                className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-[var(--color-maroon)] mb-8 tracking-tight pb-4 pt-4"
              />
              <p className="text-[var(--color-maroon)] font-medium leading-relaxed text-sm md:text-base max-w-xs mb-10 opacity-80">
                Experimente tradições angolanas em uma fusão internacional, compartilhando alegria com a família e amigos.
              </p>
              <button className="bg-[#2A2A2A] text-white px-6 py-3 text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-colors flex items-center gap-2 w-max cursor-none">
                SABER MAIS <span>→</span>
              </button>
            </motion.div>

            {/* Carousel Slider Controls */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-16 md:mt-24 flex items-center gap-6 w-full max-w-[400px]"
            >
              <span className="text-xs font-bold text-[var(--color-maroon)]">{currentIndex + 1}/6</span>
              <div className="flex-1 h-[2px] bg-[var(--color-maroon)]/30 relative">
                <motion.div 
                  className="absolute left-0 top-0 h-[2px] bg-[var(--color-maroon)]"
                  initial={false}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
                <motion.div 
                  className="w-3 h-3 rounded-full bg-[var(--color-maroon)] absolute top-1/2"
                  initial={false}
                  animate={{ left: `${progressPercentage}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ transform: "translate(-50%, -50%)" }}
                />
              </div>
              <button 
                onClick={nextImage} 
                className="text-xs font-bold uppercase tracking-widest text-[var(--color-maroon)] hover:opacity-70 flex items-center gap-1 cursor-none py-2"
              >
                NEXT <span className="ml-1">›</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column (Image) */}
          <div className="w-full md:w-[55%] flex items-center justify-end">
            <div className="relative w-full max-w-[500px] aspect-[4/3] overflow-hidden bg-[var(--color-nude)]">
              {/* Wrapper handles the very first scroll-into-view wipe */}
              <motion.div
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                whileInView={{ clipPath: "inset(0 0 0 0%)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="w-full h-full absolute inset-0"
              >
                {/* AnimatePresence handles the subsequent image swaps. initial={false} prevents it from firing on the first load. */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={currentIndex}
                    src={diningImages[currentIndex]}
                    alt="Restaurante Elegante"
                    initial={{ clipPath: "inset(0 0 0 100%)" }}
                    animate={{ clipPath: "inset(0 0 0 0%)" }}
                    exit={{ clipPath: "inset(0 100% 0 0)" }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
