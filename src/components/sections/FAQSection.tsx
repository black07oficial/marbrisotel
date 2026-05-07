"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

const faqs = [
  {
    question: "Horários de check-in e check-out no MarBrisoTel?",
    answer: "O check-in inicia às 15:00 e o check-out deve ser feito até às 12:00. Opções de early check-in e late check-out estão disponíveis mediante solicitação."
  },
  {
    question: "O MarBrisoTel, Luanda, aceita animais de estimação?",
    answer: "Para garantir o conforto de todos os hóspedes, não permitimos a entrada de animais de estimação, com exceção de cães-guia certificados."
  },
  {
    question: "Quais são as opções de estacionamento no MarBrisoTel?",
    answer: "Oferecemos serviço de manobrista gratuito 24 horas por dia e estacionamento privativo e seguro para todos os nossos hóspedes e visitantes."
  },
  {
    question: "O MarBrisoTel oferece Wi-Fi nos quartos?",
    answer: "Sim, todos os nossos quartos e áreas comuns estão equipados com Wi-Fi de alta velocidade e acesso contínuo como cortesia."
  },
  {
    question: "Qual aeroporto fica mais próximo do MarBrisoTel?",
    answer: "Estamos localizados a aproximadamente 15 minutos do Aeroporto Internacional 4 de Fevereiro. Oferecemos transfers privativos de luxo."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="min-h-screen py-24 md:py-32 bg-[var(--color-maroon)] relative flex items-center justify-center snap-start snap-always px-6 md:px-12">
      <div className="container mx-auto w-full max-w-7xl relative flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* Left Column */}
        <div className="w-full md:w-[45%] flex flex-col pt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedText
              once={true}
              as="h2"
              text={"Your\ncommon\nquestions"}
              className="font-serif text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.95] text-[var(--color-nude)] tracking-tight whitespace-pre-line pb-4 pt-4"
            />
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-[55%] flex flex-col mt-8 md:mt-0 justify-center">
          <div className="border-t border-[var(--color-nude)]/30">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border-b border-[var(--color-nude)]/30"
              >
                <button
                  className="w-full flex justify-between items-center text-left py-6 text-[var(--color-nude)] hover:opacity-80 transition-opacity"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-serif text-xl md:text-2xl pr-8">{faq.question}</span>
                  <span className="text-2xl font-light">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 font-light opacity-80 leading-relaxed text-sm md:text-base text-[var(--color-nude)]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
