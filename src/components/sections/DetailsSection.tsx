"use client";

import { motion } from "framer-motion";
import { Clock, BedDouble, ThermometerSun, Utensils, Flower2, Receipt } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";

const details = [
  { icon: Clock, text: "Check-in from 3:00 pm\nCheck-out until noon" },
  { icon: BedDouble, text: "265 rooms and 31 plush suites" },
  { icon: ThermometerSun, text: "23.01°C" },
  { icon: Utensils, text: "5 restaurants and bars" },
  { icon: Flower2, text: "J Wellness Circle" },
  { icon: Receipt, text: "GST/TIN: N/A" }
];

export function DetailsSection() {
  return (
    <section id="details" className="min-h-screen py-24 md:py-32 bg-white relative flex items-center justify-center snap-start snap-always">
      <div className="container mx-auto px-6 md:px-12 w-full max-w-7xl">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
          
          {/* Left Column: Title */}
          <div className="w-full md:w-[40%]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.8 }}
            >
              <AnimatedText
                once={true}
                as="h2"
                text="Hotel Details"
                className="font-serif text-6xl md:text-7xl lg:text-[6rem] leading-[0.95] text-[var(--color-primary)] tracking-tight pb-4 pt-4"
              />
            </motion.div>
          </div>

          {/* Right Column: List */}
          <div className="w-full md:w-[60%] flex flex-col">
            {details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`py-8 flex flex-col gap-3 ${index === 0 ? '' : 'border-t border-gray-200'}`}
              >
                <detail.icon className="w-4 h-4 text-[var(--color-maroon)] opacity-70" strokeWidth={1.5} />
                <p className="font-serif text-2xl md:text-3xl text-[var(--color-primary)] whitespace-pre-line leading-snug">
                  {detail.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
