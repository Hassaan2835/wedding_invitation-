import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, SlidersHorizontal, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Invitation', href: '#hero' },
  { label: 'Our Story', href: '#story' },
  { label: 'Events', href: '#events' },
  { label: 'RSVP & Duas', href: '#rsvp' },
  { label: 'Guide', href: '#guide' },
];

export function Navbar({ couple, isPlaying, onToggleAudio, onOpenCustomizer }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 no-print ${
        scrolled
          ? 'bg-[#041914]/90 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-lg py-2.5'
          : 'bg-gradient-to-b from-[#041914]/80 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Monogram */}
        <a href="#hero" className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#0B3B2E] font-display text-xs font-bold text-[#F3E5AB] transition-transform group-hover:scale-105">
            {couple.monogram}
          </span>
          <span className="hidden sm:inline font-serif-editorial text-lg tracking-wide text-[#FBF8F1]">
            {couple.groomFirst} &amp; {couple.brideFirst}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-[#FBF8F1]/80 hover:text-[#F3E5AB] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleAudio}
            title={isPlaying ? 'Pause ambient melody' : 'Play ambient melody'}
            className="whitespace-nowrap flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/70 px-3 py-1.5 text-xs text-[#F3E5AB] hover:border-[#F3E5AB] transition-colors cursor-pointer"
          >
            {isPlaying ? <Volume2 className="h-3.5 w-3.5 text-[#D4AF37]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isPlaying ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            onClick={onOpenCustomizer}
            title="Personalize couple names & dates"
            className="whitespace-nowrap flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/70 px-3 py-1.5 text-xs text-[#F3E5AB] hover:border-[#F3E5AB] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/70 text-[#F3E5AB]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 bg-[#041914]/95 backdrop-blur-lg px-6 py-4">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-xs uppercase tracking-[0.22em] text-[#FBF8F1]/85 hover:text-[#F3E5AB]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
