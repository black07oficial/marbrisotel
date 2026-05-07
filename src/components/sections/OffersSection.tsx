"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

const offers = [
  {
    date: "VALID: FEBRUARY 14-15, 2025",
    title: "A Palace Love Story",
    desc: "Enter a one-of-a-kind love story within the opulent surroundings of MarBrisoTel, Luanda.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    date: "VALID: FEBRUARY 18-25, 2025",
    title: "Spa & Wellness Package",
    desc: "Unwind with our Spa & Wellness Package, offering spa treatments, healthy meals, and fitness access.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    date: "VALID: MARCH 16-28, 2025",
    title: "Honeymoon Retreat",
    desc: "Your fairytale honeymoon awaits at our luxurious hotel. Book now for an unforgettable experience.",
    image: "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    date: "VALID: FEBRUARY 16-22, 2025",
    title: "Luxury Weekend Escape",
    desc: "Enjoy a luxurious weekend with a suite stay, breakfast, late check-out, and VIP spa access.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
  },
  {
    date: "VALID: FEBRUARY 10-16, 2025",
    title: "Stay & Play Golf Package",
    desc: "Our Stay & Play Golf Package includes a round of golf, luxury accommodation, and access to world-class facilities.",
    image: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    date: "VALID: MARCH 09-21, 2025",
    title: "Luxury Dinner & Stay Offer",
    desc: "Enjoy a gourmet dinner and luxurious stay with our Exclusive Dinner & Stay Package.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  }
];

export function OffersSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check immediately on mount
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const nextSlide = () => {
    // If we are at the end, jump back to 0.
    // On desktop we show 3 items at once, so max index is length - 3
    const maxIndex = isMobile ? offers.length - 1 : offers.length - 3;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Progress is relative to how many clicks we can make.
  const maxIndex = isMobile ? offers.length - 1 : offers.length - 3;
  const progressPercentage = maxIndex === 0 ? 100 : (currentIndex / maxIndex) * 100;
  
  // Shift percentage per index
  const shiftPercent = isMobile ? 100 : (100 / 3);

  return (
    <section id="offers" className="min-h-screen py-24 md:py-32 bg-white relative snap-start snap-always overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 w-full max-w-[1500px]">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 px-4">
          <AnimatedText
            once={true}
            as="h2"
            text={"Packages and\nOffers"}
            className="font-serif text-6xl md:text-[7rem] leading-[0.9] text-[var(--color-primary)] tracking-tight whitespace-pre-line"
          />
          <button className="mt-8 md:mt-0 bg-[#2A2A2A] text-white px-8 py-4 text-[10px] md:text-xs uppercase tracking-widest font-bold hover:bg-black transition-colors flex items-center gap-2">
            SHOW ALL PACKAGES <span>→</span>
          </button>
        </div>

        {/* Carousel Container */}
        <div className="border-t border-b md:border border-gray-200 overflow-hidden relative">
          <motion.div 
            className="flex divide-x divide-gray-200 w-full"
            animate={{ x: `-${currentIndex * shiftPercent}%` }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            {offers.map((offer, i) => (
              <motion.div 
                key={i} 
                className="flex-none w-full md:w-[33.3333%] p-6 md:p-12 flex flex-col items-center text-center bg-white"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
              >
                <div className="w-full aspect-[4/3] mb-8 overflow-hidden">
                  <img 
                    src={offer.image} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                    alt={offer.title} 
                  />
                </div>
                <span className="text-[var(--color-maroon)] text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-4">
                  {offer.date}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-[var(--color-primary)] mb-4">{offer.title}</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-sm mb-10">{offer.desc}</p>
                <button className="mt-auto bg-[#EBD5B3] text-[var(--color-primary)] px-6 py-3 text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center gap-2">
                  SHOW MORE <span>→</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="mt-16 md:mt-24 flex items-center justify-center gap-6 w-full max-w-[400px] mx-auto">
          <span className="text-xs font-bold text-[var(--color-maroon)]">{currentIndex + (isMobile ? 1 : 3)}/{offers.length}</span>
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
            onClick={nextSlide} 
            className="text-xs font-bold uppercase tracking-widest text-[var(--color-maroon)] hover:opacity-70 flex items-center gap-1 cursor-pointer py-2"
          >
            NEXT <span className="ml-1">›</span>
          </button>
        </div>

      </div>
    </section>
  );
}
