"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Calendar, Users, Search, Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export function StickyBookingBar() {
  const [expanded, setExpanded] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const router = useRouter();

  const handleSearch = () => {
    // Redirect to booking page with params
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    params.set("guests", adults.toString());
    
    setExpanded(false);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      <div className="container mx-auto px-4 pb-6 flex justify-center pointer-events-auto">
        <motion.div
          layout
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          className="bg-white text-[var(--color-primary)] shadow-2xl overflow-visible flex flex-col md:flex-row relative"
          style={{ borderRadius: "0" }}
        >
          <AnimatePresence mode="wait">
            {!expanded ? (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, display: "none" }}
                className="flex items-center"
              >
                <button
                  onClick={() => setExpanded(true)}
                  className="px-8 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors uppercase tracking-widest text-sm font-medium"
                >
                  <Search className="w-4 h-4" />
                  Verificar Disponibilidade
                </button>
                <Button variant="primary" onClick={() => setExpanded(true)}>
                  Reservar Agora
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, display: "none" }}
                className="flex flex-col md:flex-row items-center w-full max-w-4xl"
              >
                <div className="flex-1 flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-gray-200 w-full relative">
                  
                  {/* Check-in */}
                  <div className="w-full px-6 py-4 flex items-center gap-4 hover:bg-gray-50">
                    <Calendar className="text-gray-400" />
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Check-in</div>
                      <input 
                        type="date" 
                        className="w-full outline-none bg-transparent font-medium cursor-pointer text-gray-800"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Check-out */}
                  <div className="w-full px-6 py-4 flex items-center gap-4 hover:bg-gray-50">
                    <Calendar className="text-gray-400" />
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Check-out</div>
                      <input 
                        type="date" 
                        className="w-full outline-none bg-transparent font-medium cursor-pointer text-gray-800"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        min={checkIn}
                      />
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="w-full relative">
                    <div 
                      className="w-full px-6 py-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => setShowGuestDropdown(!showGuestDropdown)}
                    >
                      <Users className="text-gray-400" />
                      <div className="flex-1">
                        <div className="text-xs uppercase tracking-wider text-gray-500">Hóspedes</div>
                        <div className="font-medium">{adults} {adults === 1 ? "Adulto" : "Adultos"}</div>
                      </div>
                    </div>
                    
                    {/* Guests Dropdown */}
                    <AnimatePresence>
                      {showGuestDropdown && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute bottom-full left-0 w-full mb-2 bg-white shadow-xl border border-gray-100 p-4 z-50 cursor-default"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-sm">Adultos</div>
                              <div className="text-xs text-gray-500">+18 anos</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={() => setAdults(Math.max(1, adults - 1))}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-4 text-center font-medium">{adults}</span>
                              <button 
                                onClick={() => setAdults(Math.min(10, adults + 1))}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <Button 
                            variant="primary" 
                            className="w-full mt-6 py-2 text-xs" 
                            withArrow={false}
                            onClick={() => setShowGuestDropdown(false)}
                          >
                            Confirmar
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="w-full md:w-auto p-2 flex flex-col gap-2 bg-white">
                  <Button variant="primary" className="w-full h-full py-4 px-8" onClick={handleSearch}>
                    Buscar Quartos
                  </Button>
                  <button
                    onClick={() => { setExpanded(false); setShowGuestDropdown(false); }}
                    className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-black py-2 font-bold transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
