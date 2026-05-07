"use client";

import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section id="contact" className="min-h-screen snap-start snap-always bg-white text-[var(--color-primary)] flex items-center justify-center relative">
      <div className="container mx-auto px-6 md:px-12 py-24 flex flex-col md:flex-row w-full">
        
        {/* LEFT SIDEBAR */}
        <div className="w-full md:w-1/4 flex flex-col justify-between mb-16 md:mb-0">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="font-bold uppercase tracking-widest text-[10px] mb-4 text-black">Hotel</h4>
              <ul className="space-y-2 text-sm font-serif text-gray-600">
                <li><a href="#" className="hover:text-black transition-colors">Quartos</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Galeria</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Salas de Conferência</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Especiais</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Notícias</a></li>
                <li className="flex items-center gap-2 text-black">
                  <span className="w-1 h-1 bg-black rounded-full"></span>
                  <a href="#" className="hover:opacity-70 transition-opacity">Contato</a>
                </li>
              </ul>
            </motion.div>


          </div>
          
          <motion.div 
            className="hidden md:block mt-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
             <button className="bg-black text-white px-12 py-4 uppercase tracking-widest text-xs hover:bg-black/80 transition-colors">
               Reservar
             </button>
          </motion.div>
        </div>

        {/* CENTER / MAIN CONTENT */}
        <div className="w-full md:w-3/4 md:pl-16 flex flex-col justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none font-light mb-2 text-gray-600">Contato</h1>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none font-light mb-16 text-gray-600">MarBrisoTel</h1>
            </motion.div>

            {/* Form */}
            <motion.form 
              className="max-w-2xl mb-16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="border-b border-gray-300 pb-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Nome Completo</label>
                  <input type="text" className="w-full outline-none bg-transparent text-sm" />
                </div>
                <div className="border-b border-gray-300 pb-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Endereço de E-mail</label>
                  <input type="email" className="w-full outline-none bg-transparent text-sm" />
                </div>
              </div>
              <div className="border-b border-gray-300 pb-2 mb-8">
                <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Mensagem</label>
                <input type="text" className="w-full outline-none bg-transparent text-sm" />
              </div>
              <button type="submit" className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 text-gray-400 hover:text-black transition-colors">
                Enviar <span>→</span>
              </button>
            </motion.form>

            {/* Contact Info */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="font-serif text-gray-400 leading-relaxed text-base md:text-lg">
                <p>Phone +244 923 000 000</p>
                <p>Fax +244 923 000 001</p>
                <p>hotel@marbrisotel.com</p>
              </div>
              <div className="font-serif text-gray-400 leading-relaxed text-base md:text-lg">
                <p>Avenida Marginal, Luanda,</p>
                <p>Angola</p>
                <a href="#" className="text-[10px] font-sans uppercase tracking-widest font-bold text-gray-800 flex items-center gap-2 mt-4 hover:text-black transition-colors">
                  Ver no Mapa <span>→</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>



      </div>
    </section>
  );
}
