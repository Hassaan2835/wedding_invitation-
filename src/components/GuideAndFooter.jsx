import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, PhoneCall, HeartHandshake, Sparkles } from 'lucide-react';
import { RoyalDivider } from './RoyalOrnaments';

export function GuideAndFooter({ couple, etiquette, contact }) {
  const whatsappClean = contact.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappLink = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    `Assalamu Alaikum! Confirming our RSVP for ${couple.groomFirst} & ${couple.brideFirst}'s wedding celebrations.`
  )}`;

  return (
    <>
      {/* Hospitality & Etiquette Guide */}
      <section id="guide" className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#041914]/55">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <span className="text-xs uppercase tracking-[0.32em] text-[#D4AF37]">
              Guest Hospitality
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-gold-foil">
              Notes &amp; Etiquette
            </h2>
            <RoyalDivider />
          </motion.div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {etiquette.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="royal-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
                  <h3 className="font-display text-lg text-[#F3E5AB]">{item.title}</h3>
                </div>
                <p className="mt-2.5 font-serif-editorial text-base leading-relaxed text-[#FBF8F1]/80">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Concierge Banner */}
          <div className="mt-10 royal-card rounded-3xl p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4AF37]">
                <HeartHandshake className="h-4 w-4" />
                <span>Family Hospitality Desk</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-[#FBF8F1]">
                Need Assistance With Travel or Seating?
              </h3>
              <p className="text-sm text-[#FBF8F1]/75">
                Reach our family concierge directly via WhatsApp at {contact.whatsappNumber}
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B8912D] via-[#E7CE7A] to-[#B8912D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#041914] shadow-lg transition-transform hover:scale-[1.03]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </section>

      {/* Royal Footer */}
      <footer className="border-t border-[#D4AF37]/25 bg-[#03130F] py-14 px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#06231D] font-display text-base font-bold text-[#F3E5AB]">
            {couple.monogram}
          </div>
          <h3 className="mt-4 font-display text-2xl sm:text-3xl text-gold-foil">
            {couple.groomFirst} &amp; {couple.brideFirst}
          </h3>
          <p className="mt-1.5 font-serif-editorial italic text-base text-[#FBF8F1]/75">
            {couple.mainDateDisplay} · {couple.city}
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#06231D]/70 px-4 py-1 text-xs tracking-[0.2em] text-[#F3E5AB]">
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            <span>{couple.hashtag}</span>
          </p>
          <p className="mt-6 text-[11px] tracking-wider text-[#FBF8F1]/45">
            With love and gratitude from both families · {contact.email}
          </p>
        </div>
      </footer>
    </>
  );
}
