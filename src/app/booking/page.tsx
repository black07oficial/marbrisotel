"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Calendar, Users, Check, ArrowRight } from "lucide-react";

// Mock Rooms Data
const availableRooms = [
  { 
    id: 1, 
    name: "Suíte Vista Mar", 
    price: 450000, 
    size: "85m²", 
    beds: "1 Cama King Size", 
    description: "Desperte com o som das ondas nesta suíte deslumbrante, equipada com varanda privativa e amenidades premium.",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80" 
  },
  { 
    id: 2, 
    name: "Quarto Premium Jardim", 
    price: 320000, 
    size: "65m²", 
    beds: "2 Camas Queen Size", 
    description: "Um refúgio tranquilo com vista para nossos jardins botânicos. Perfeito para relaxamento absoluto.",
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80" 
  },
  { 
    id: 3, 
    name: "Cobertura Presidencial", 
    price: 1200000, 
    size: "150m²", 
    beds: "1 Cama King, 1 Sala", 
    description: "O auge do luxo em Luanda. Vista panorâmica de 360 graus, serviço de mordomo 24h e piscina privativa.",
    img: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1000&q=80" 
  }
];

function BookingContent() {
  const searchParams = useSearchParams();
  const checkin = searchParams.get("checkin");
  const checkout = searchParams.get("checkout");
  const guests = searchParams.get("guests") || "2";

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <>
      <Header />
      
      {/* Mini Hero */}
      <div className="h-[50vh] relative bg-[var(--color-primary)] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542314831-c53cd4b85d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Booking" 
          className="w-full h-full object-cover absolute inset-0 z-0" 
        />
        <div className="relative z-20 text-center mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Sua Estadia
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-white/80 text-sm tracking-widest uppercase font-medium bg-white/10 backdrop-blur-md py-4 px-8 rounded-full"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(checkin)} <ArrowRight className="w-3 h-3 inline mx-1" /> {formatDate(checkout)}</span>
            </div>
            <div className="w-1 h-1 bg-white/50 rounded-full hidden md:block" />
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{guests} {Number(guests) === 1 ? "Hóspede" : "Hóspedes"}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Available Rooms List */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          {availableRooms.map((room, index) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white flex flex-col md:flex-row shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Room Image */}
              <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden group">
                <img 
                  src={room.img} 
                  alt={room.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Room Details */}
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-3xl text-[var(--color-primary)] mb-4">{room.name}</h3>
                  <p className="text-gray-500 font-light leading-relaxed mb-6">
                    {room.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-xs uppercase tracking-widest text-gray-400 font-bold mb-8">
                    <span className="flex items-center gap-1 border border-gray-200 px-3 py-1"><Check className="w-3 h-3" /> {room.size}</span>
                    <span className="flex items-center gap-1 border border-gray-200 px-3 py-1"><Check className="w-3 h-3" /> {room.beds}</span>
                    <span className="flex items-center gap-1 border border-gray-200 px-3 py-1"><Check className="w-3 h-3" /> Vista Mar</span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100">
                  <div className="mb-6 md:mb-0 text-center md:text-left">
                    <span className="block text-xs uppercase tracking-widest text-gray-400 mb-1">A partir de</span>
                    <div className="font-serif text-4xl text-[var(--color-primary)]">
                      Kz {room.price.toLocaleString('pt-AO')} <span className="text-sm font-sans text-gray-400 font-light">/ noite</span>
                    </div>
                  </div>
                  <Button variant="primary" className="w-full md:w-auto px-12 py-4">
                    Selecionar
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default function BookingPage() {
  return (
    <main className="bg-[var(--color-offwhite)] min-h-screen relative">
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary)]">
          <div className="text-white font-serif text-2xl animate-pulse">Carregando...</div>
        </div>
      }>
        <BookingContent />
      </Suspense>
    </main>
  );
}
