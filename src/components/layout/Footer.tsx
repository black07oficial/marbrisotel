export function Footer() {
  const tickerItems = [
    "HOTEL", "RESTAURANT", "SPA", "WEDDINGS", "LOBBY BAR", "ROOFTOP BAR"
  ];

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-sand)] h-screen snap-start snap-always flex flex-col justify-between overflow-hidden relative">
      
      {/* TOP SECTION: Huge Text and Ticker */}
      <div className="pt-12">
        <div className="w-full px-4 mb-4 flex justify-center">
          <h1 className="font-serif text-[12vw] sm:text-[13vw] leading-[0.8] tracking-tighter uppercase text-center whitespace-nowrap">
            MARBRISOTEL
          </h1>
        </div>
        
        {/* Infinite Scrolling Ticker */}
        <div className="w-full overflow-hidden border-b border-t border-[var(--color-sand)]/20 py-3 flex">
          <div className="flex w-max animate-marquee items-center text-sm md:text-base uppercase tracking-widest">
            {/* Primeira Metade */}
            <div className="flex items-center">
              {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
                <span key={`a-${i}`} className="px-8 md:px-12 whitespace-nowrap">{item}</span>
              ))}
            </div>
            {/* Segunda Metade Idêntica */}
            <div className="flex items-center">
              {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
                <span key={`b-${i}`} className="px-8 md:px-12 whitespace-nowrap">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CENTER SECTION: Logo Mark */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-16 h-16 md:w-20 md:h-20 border border-[var(--color-sand)] rounded-full flex items-center justify-center hover:bg-[var(--color-sand)] hover:text-[var(--color-primary)] transition-colors duration-500 cursor-pointer">
          <span className="font-serif text-3xl md:text-4xl">M</span>
        </div>
      </div>

      {/* BOTTOM SECTION: Links */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 pt-8 pb-32 md:pb-40 text-[10px] md:text-xs uppercase tracking-widest font-medium gap-4 md:gap-0 relative z-10">
        <a href="https://julioperdigao.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">Desenvolvido por Dev Black</a>
        
        <div className="flex gap-8 md:gap-16">
          <a href="#" className="hover:opacity-70 transition-opacity">Privacy Policy</a>
          <a href="#" className="hover:opacity-70 transition-opacity">Cookie Policy</a>
        </div>
        
        <span>© {new Date().getFullYear()} MARBRISOTEL LUANDA</span>
      </div>

    </footer>
  );
}
