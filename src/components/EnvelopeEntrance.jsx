import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BotanicalCorner, HangingLantern } from './RoyalOrnaments';

export function EnvelopeEntrance({ couple, onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleTrigger = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#041914] via-[#06231D] to-[#03120E] px-4 py-6 sm:py-8 bg-mughal-lattice"
    >
      {/* Hanging lanterns */}
      <div className="pointer-events-none hidden sm:block absolute top-0 left-6 sm:left-16 lantern-sway opacity-80">
        <HangingLantern size={44} />
      </div>
      <div className="pointer-events-none hidden sm:block absolute top-0 right-6 sm:right-16 lantern-sway-delayed opacity-80">
        <HangingLantern size={44} />
      </div>

      {/* Radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.14) 0%, rgba(6, 35, 29, 0) 62%)',
        }}
      />

      {/* Bismillah Header */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-6 text-center"
      >
        <p className="font-arabic text-2xl sm:text-3xl text-[#F3E5AB] tracking-wide drop-shadow">
          {couple.blessingArabic}
        </p>
        <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D4AF37]/80">
          Royal Wedding Invitation
        </p>
      </motion.div>

      {/* Luxury Velvet Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <div
          onClick={handleTrigger}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleTrigger()}
          aria-label="Open Royal Wedding Invitation"
          className="group relative cursor-pointer select-none overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#0D4334] via-[#072921] to-[#041712] p-7 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:-translate-y-1"
        >
          {/* Decorative inner gold frame */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/30" />

          {/* Corner florals */}
          <BotanicalCorner className="pointer-events-none absolute top-2 left-2 w-12 h-12 sm:w-16 sm:h-16 opacity-80" />
          <BotanicalCorner className="pointer-events-none absolute top-2 right-2 w-12 h-12 sm:w-16 sm:h-16 -scale-x-100 opacity-80" />
          <BotanicalCorner className="pointer-events-none absolute bottom-2 left-2 w-12 h-12 sm:w-16 sm:h-16 -scale-y-100 opacity-80" />
          <BotanicalCorner className="pointer-events-none absolute bottom-2 right-2 w-12 h-12 sm:w-16 sm:h-16 scale-x-[-1] scale-y-[-1] opacity-80" />

          {/* Envelope V-flap lines */}
          <motion.div
            animate={opening ? { rotateX: 165, opacity: 0 } : { rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-36 origin-top"
          >
            <svg viewBox="0 0 400 130" className="w-full h-full" preserveAspectRatio="none">
              <path
                d="M 0 0 L 200 112 L 400 0"
                fill="rgba(16, 76, 58, 0.45)"
                stroke="#D4AF37"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Card Content Inside */}
          <motion.div
            animate={opening ? { y: -22, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.65 }}
            className="relative z-10 flex flex-col items-center text-center pt-4 pb-2"
          >
            <span className="text-[11px] uppercase tracking-[0.34em] text-[#F3E5AB]/80">
              Save the Dates · {couple.city}
            </span>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl tracking-wide text-gold-foil">
              {couple.groomFirst} <span className="font-script text-4xl sm:text-5xl text-[#F3E5AB]">&amp;</span>{' '}
              {couple.brideFirst}
            </h1>

            <p className="mt-2 font-serif-editorial italic text-base sm:text-lg text-[#FBF8F1]/85">
              {couple.mainDateDisplay}
            </p>

            {/* Embossed Gold Wax Seal Button */}
            <div className="my-7 flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                className="wax-seal-btn relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F3E5AB]/80 bg-gradient-to-br from-[#F3E5AB] via-[#C69B32] to-[#7D5B12] text-[#051E18] shadow-2xl"
              >
                {/* Inner wax rim */}
                <div className="absolute inset-1.5 rounded-full border border-[#06231D]/30" />
                <div className="flex flex-col items-center">
                  <span className="font-display text-lg font-bold tracking-wider text-[#051E18]">
                    {couple.monogram}
                  </span>
                </div>
              </motion.div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#041914]/65 px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#F3E5AB] transition-colors group-hover:border-[#F3E5AB] group-hover:bg-[#D4AF37]/15">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Tap Wax Seal to Open</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 mt-6 text-center text-xs tracking-wider text-[#FBF8F1]/60"
      >
        Includes ambient instrumental melody · Toggle sound anytime
      </motion.p>
    </motion.div>
  );
}
