import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Sparkles, ChevronDown } from 'lucide-react';
import { HangingLantern, MughalArchFrame, RoyalDivider } from './RoyalOrnaments';

function getRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function HeroSection({ couple }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(couple.mainDateISO));

  useEffect(() => {
    setTimeLeft(getRemaining(couple.mainDateISO));
    const timer = setInterval(() => {
      setTimeLeft(getRemaining(couple.mainDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [couple.mainDateISO]);

  const countdownUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-14 sm:pb-20 px-3 sm:px-6 bg-mughal-lattice"
    >
      {/* Ambient emerald & gold radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 35%, rgba(24, 92, 72, 0.45) 0%, rgba(6, 35, 29, 0.2) 55%, transparent 100%)',
        }}
      />

      {/* Flanking Hanging Lanterns */}
      <div className="pointer-events-none hidden md:block absolute top-14 left-12 lg:left-24 lantern-sway opacity-85">
        <HangingLantern size={54} />
      </div>
      <div className="pointer-events-none hidden md:block absolute top-14 right-12 lg:right-24 lantern-sway-delayed opacity-85">
        <HangingLantern size={54} />
      </div>

      {/* Main Royal Arch Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="royal-card relative overflow-hidden rounded-3xl px-6 pt-20 pb-12 sm:px-14 sm:pt-28 md:px-20 md:pt-32 sm:pb-16 text-center">
          {/* Mughal Arch Vector Frame Overlay */}
          <MughalArchFrame className="pointer-events-none absolute inset-2 sm:inset-3 w-[calc(100%-1rem)] sm:w-[calc(100%-1.5rem)] h-[calc(100%-1rem)] sm:h-[calc(100%-1.5rem)] opacity-20 sm:opacity-55" />

          <div className="relative z-10 mx-auto max-w-md sm:max-w-lg">
            {/* Bismillah */}
            <p className="font-arabic text-xl sm:text-3xl text-[#F3E5AB] drop-shadow-sm">
              {couple.blessingArabic}
            </p>
            <p className="mt-1.5 mx-auto max-w-[205px] sm:max-w-[280px] text-[9px] sm:text-[11px] leading-relaxed uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#D4AF37]/85">
              {couple.blessingTranslation}
            </p>

            <RoyalDivider />

            {/* Parents' Names */}
            <div className="space-y-1 text-xs sm:text-sm text-[#FBF8F1]/80 font-serif-editorial tracking-wide">
              <p>{couple.groomParents}</p>
              <p className="text-[#D4AF37]">&amp;</p>
              <p>{couple.brideParents}</p>
            </div>

            <p className="mt-4 mx-auto max-w-xs sm:max-w-sm text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] leading-relaxed text-[#F3E5AB]/80">
              {couple.heroTagline}
            </p>

            {/* Couple Grand Typography */}
            <div className="my-6 sm:my-10">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide text-gold-foil leading-tight">
                {couple.groomFirst}
              </h1>
              <div className="my-0.5 sm:my-1 font-script text-3xl sm:text-5xl text-[#F3E5AB]/95">
                &amp;
              </div>
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide text-gold-foil leading-tight">
                {couple.brideFirst}
              </h1>
              <p className="mt-2.5 sm:mt-3 font-serif-editorial italic text-sm sm:text-lg text-[#FBF8F1]/80">
                {couple.groomFull} &amp; {couple.brideFull}
              </p>
            </div>

            {/* Dates & Location Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#D4AF37]/45 bg-[#041914]/75 px-4 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-sm tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#F3E5AB]">
              <span>{couple.mainDateDisplay}</span>
              <span className="text-[#D4AF37]">•</span>
              <span>{couple.city}</span>
            </div>

            {/* Quranic Blessing */}
            <blockquote className="mt-6 sm:mt-7 font-serif-editorial italic text-xs sm:text-base leading-relaxed text-[#FBF8F1]/80 max-w-md mx-auto">
              {couple.quranVerse}
              <footer className="mt-1.5 not-italic text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                — {couple.quranRef}
              </footer>
            </blockquote>

            {/* Live Countdown */}
            <div className="mt-7 sm:mt-9 grid grid-cols-4 gap-1.5 sm:gap-4 max-w-md mx-auto">
              {countdownUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-t-full rounded-b-xl border border-[#D4AF37]/40 bg-[#041914]/75 px-1 sm:px-2 py-3 sm:py-4 shadow-inner"
                >
                  <div className="font-display text-lg sm:text-3xl font-bold text-[#F3E5AB]">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-1 text-[8px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#D4AF37]/85">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#rsvp"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B8912D] via-[#E7CE7A] to-[#B8912D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#041914] shadow-[0_12px_32px_rgba(212,175,55,0.35)] transition-transform hover:scale-[1.03]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Confirm RSVP</span>
              </a>
              <a
                href="#events"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#041914]/60 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F3E5AB] hover:border-[#F3E5AB] hover:bg-[#D4AF37]/10 transition-colors"
              >
                <CalendarHeart className="h-4 w-4 text-[#D4AF37]" />
                <span>View Celebrations</span>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="mt-6 flex justify-center">
          <a
            href="#story"
            aria-label="Scroll to Our Story"
            className="inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37]/75 hover:text-[#F3E5AB] transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
