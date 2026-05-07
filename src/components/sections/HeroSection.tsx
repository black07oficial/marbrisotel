"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

const navLinks = [
  { label: "Suites", href: "#suites" },
  { label: "Dining", href: "#dining" },
  { label: "Spa & Wellness", href: "#spa" },
  { label: "Weddings", href: "#weddings" },
  { label: "Offers", href: "#offers" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus the search input when search overlay opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 300);
    }
  }, [searchOpen]);

  // Close overlays on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Filter nav links by search query
  const filteredLinks = searchQuery.trim()
    ? navLinks.filter((l) =>
        l.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : navLinks;

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen snap-start snap-always w-full overflow-hidden bg-[var(--color-primary)]">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="MarBrisoTel Hero"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Top Navbar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center px-6 md:px-12 py-6 text-white"
      >
        <div className="flex gap-6 items-center text-xs tracking-widest uppercase">
          <span className="cursor-pointer hover:opacity-70 transition-opacity">PT <span className="text-[10px]">▼</span></span>
          <button
            onClick={() => { setSearchOpen(true); setMenuOpen(false); }}
            className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            Search
          </button>
        </div>
        <div className="flex flex-col items-center">
          <span className="tracking-[0.25em] uppercase text-base md:text-lg text-[#EBD5B3] font-serif">MarBrisoTel</span>
          <span className="text-[7px] md:text-[9px] tracking-[0.35em] uppercase text-[#EBD5B3]/60">ESTD 2024</span>
        </div>
        <div className="flex gap-5 items-center text-xs tracking-widest uppercase">
          <span className="hidden md:inline">☀ {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span>
          <button
            onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }}
            className="flex flex-col gap-[5px] w-6 cursor-pointer hover:opacity-70 transition-opacity"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="h-[1.5px] bg-white w-full block origin-center"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -3.25 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="h-[1.5px] bg-white w-full block origin-center"
            />
          </button>
        </div>
      </motion.div>

      {/* ========== MENU OVERLAY ========== */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-[var(--color-primary)]/95 backdrop-blur-md flex items-center justify-center"
          >
            {/* Close area */}
            <button
              className="absolute top-6 right-6 md:right-12 text-white hover:opacity-70 transition-opacity"
              onClick={() => setMenuOpen(false)}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <nav className="flex flex-col items-center gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight hover:text-[#EBD5B3] transition-colors py-2"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Bottom info */}
            <div className="absolute bottom-12 left-6 md:left-12 right-6 md:right-12 flex justify-between items-end text-white/50 text-[10px] uppercase tracking-widest">
              <div>
                <p>Avenida Marginal, Luanda</p>
                <p>Angola</p>
              </div>
              <div className="text-right">
                <p>+244 923 000 000</p>
                <p>hotel@marbrisotel.com</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== SEARCH OVERLAY ========== */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--color-primary)]/95 backdrop-blur-md flex flex-col items-center justify-center px-6"
          >
            {/* Close */}
            <button
              className="absolute top-6 right-6 md:right-12 text-white hover:opacity-70 transition-opacity"
              onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Search input */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="w-full max-w-2xl"
            >
              <div className="border-b-2 border-white/30 pb-4 flex items-center gap-4">
                <svg className="w-6 h-6 text-white/50 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="O que procura?"
                  className="bg-transparent outline-none text-white font-serif text-3xl md:text-5xl w-full placeholder:text-white/30"
                />
              </div>

              {/* Filtered results */}
              <div className="mt-8 flex flex-col gap-1">
                {searchQuery.trim() && filteredLinks.length === 0 && (
                  <p className="text-white/40 text-sm uppercase tracking-widest">Nenhum resultado encontrado</p>
                )}
                {filteredLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left text-white/70 hover:text-[#EBD5B3] transition-colors font-serif text-xl md:text-2xl py-3 border-b border-white/10 flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      Ir →
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Title */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center pointer-events-none px-4">
        <AnimatedText
          text="MarBrisoTel"
          as="h1"
          once={false}
          mode="letter"
          className="text-white text-6xl md:text-[8rem] lg:text-[10rem] font-serif tracking-tight leading-none"
        />
      </div>

      {/* Bottom Content Area — text + button side by side */}
      <div className="absolute bottom-10 md:bottom-16 right-6 md:right-[8%] z-20 flex items-end gap-6 pointer-events-auto">
        <p className="text-xs md:text-sm font-light leading-relaxed text-white max-w-[280px]">
          Reconhecido com a classificação de duas estrelas do Forbes Travel Guide por oito anos consecutivos. Um refúgio de excelência.
        </p>
        <button className="bg-[#EBD5B3] text-[var(--color-primary)] px-5 py-2.5 text-[9px] uppercase tracking-widest font-bold hover:bg-white transition-colors whitespace-nowrap flex items-center gap-2 shrink-0">
          BOOKING NOW <span>→</span>
        </button>
      </div>

      {/* Cortina Branca Inicial (Loading Reveal) */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-[var(--color-offwhite)] z-[55] flex items-center justify-center"
      >
        <motion.span
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif text-2xl md:text-4xl text-[var(--color-primary)] tracking-[0.3em] uppercase"
        >
          MarBrisoTel
        </motion.span>
      </motion.div>
    </section>
  );
}
