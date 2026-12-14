import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Sparkles, Users, MessageCircleHeart, Printer, RotateCcw, Ticket } from 'lucide-react';
import { RoyalDivider } from './RoyalOrnaments';

export function RsvpAndWishesSection({ couple, events, wishes, onAddWish }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState(events.map((e) => e.name));
  const [message, setMessage] = useState('');
  const [submittedPass, setSubmittedPass] = useState(null);
  const [error, setError] = useState('');

  const toggleEvent = (evName) => {
    setSelectedEvents((prev) =>
      prev.includes(evName) ? prev.filter((item) => item !== evName) : [...prev, evName]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to confirm your RSVP.');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setError('Please select at least one celebration you plan to attend.');
      return;
    }
    setError('');

    const passId = `ZA-${Math.floor(100000 + Math.random() * 900000)}`;
    const passData = {
      passId,
      name: name.trim(),
      phone: phone.trim(),
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? selectedEvents : [],
      message: message.trim(),
    };

    if (message.trim()) {
      onAddWish({
        id: `wish-${Date.now()}`,
        name: name.trim(),
        relation: attending === 'yes' ? `Attending (${guests} Guest${guests > 1 ? 's' : ''})` : 'Sending Warm Duas',
        message: message.trim(),
        events: attending === 'yes' ? selectedEvents : [],
        createdAt: 'Just now',
      });
    }

    setSubmittedPass(passData);

    // Royal Gold & Emerald Confetti Celebration
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D4AF37', '#F3E5AB', '#0F4C3A', '#FBF8F1', '#B8912D'],
    });
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 sm:px-6 bg-mughal-lattice">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs uppercase tracking-[0.32em] text-[#D4AF37]">
            Kindly Reply
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-gold-foil">
            RSVP &amp; Blessings Wall
          </h2>
          <p className="mt-3 font-serif-editorial italic text-base sm:text-lg text-[#FBF8F1]/75 max-w-xl mx-auto">
            Your presence and heartfelt prayers mean the world to both families
          </p>
          <RoyalDivider />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Embossed Ivory RSVP Card or Digital VIP Pass */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            {!submittedPass ? (
              <form
                onSubmit={handleSubmit}
                className="royal-card-ivory rounded-3xl p-7 sm:p-10 space-y-6"
              >
                <div className="text-center border-b border-[#B8912D]/25 pb-5">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#8E6B1E]">
                    Répondez S&apos;il Vous Plaît
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-[#06231D]">
                    Confirm Your Presence
                  </h3>
                </div>

                {error && (
                  <div className="rounded-xl border border-[#7A1C24]/30 bg-[#7A1C24]/10 px-4 py-2.5 text-xs font-medium text-[#7A1C24]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-1.5 font-semibold">
                      Guest / Family Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mr. & Mrs. Bilal Ahmed"
                      className="w-full rounded-xl border border-[#B8912D]/35 bg-white/85 px-4 py-2.5 text-sm text-[#16211E] placeholder:text-[#52635D]/50 focus:border-[#0B3B2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-1.5 font-semibold">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full rounded-xl border border-[#B8912D]/35 bg-white/85 px-4 py-2.5 text-sm text-[#16211E] placeholder:text-[#52635D]/50 focus:border-[#0B3B2E] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Attending Toggle */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-2 font-semibold">
                    Will You Be Joining Us?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`rounded-xl border px-2.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.15em] transition-all cursor-pointer ${
                        attending === 'yes'
                          ? 'border-[#06231D] bg-[#06231D] text-[#F3E5AB] shadow-md'
                          : 'border-[#B8912D]/35 bg-white/60 text-[#16211E] hover:bg-white'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`rounded-xl border px-2.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.15em] transition-all cursor-pointer ${
                        attending === 'no'
                          ? 'border-[#7A1C24] bg-[#7A1C24] text-[#FBF8F1] shadow-md'
                          : 'border-[#B8912D]/35 bg-white/60 text-[#16211E] hover:bg-white'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    {/* Guest Count */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-2 font-semibold">
                        Number of Guests
                      </label>
                      <div className="grid grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setGuests(num)}
                            className={`flex h-10 sm:w-12 items-center justify-center rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                              guests === num
                                ? 'border-[#06231D] bg-[#06231D] text-[#F3E5AB]'
                                : 'border-[#B8912D]/35 bg-white/60 text-[#16211E] hover:bg-white'
                            }`}
                          >
                            {num === 6 ? '6+' : num}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Events Selection */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-2 font-semibold">
                        Select Functions You Will Grace
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {events.map((ev) => {
                          const active = selectedEvents.includes(ev.name);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.name)}
                              className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#0B3B2E] bg-[#0B3B2E] text-[#F3E5AB]'
                                  : 'border-[#B8912D]/35 bg-white/60 text-[#52635D] hover:bg-white'
                              }`}
                            >
                              {active && <Check className="h-3.5 w-3.5 text-[#D4AF37]" />}
                              <span>{ev.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Dua / Message */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#52635D] mb-1.5 font-semibold">
                    Heartfelt Dua or Message for the Couple
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a warm blessing or note for Zain & Ayesha..."
                    className="w-full rounded-xl border border-[#B8912D]/35 bg-white/85 px-4 py-2.5 text-sm text-[#16211E] placeholder:text-[#52635D]/50 focus:border-[#0B3B2E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#06231D] via-[#0F4C3A] to-[#06231D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F3E5AB] shadow-lg transition-transform hover:scale-[1.01] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                  <span>Submit RSVP &amp; Generate E-Pass</span>
                </button>
              </form>
            ) : (
              /* Digital Royal Hospitality Pass */
              <div className="royal-card rounded-3xl p-7 sm:p-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#041914]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB]">
                  <Ticket className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Royal Hospitality E-Pass</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl text-gold-foil">
                  {submittedPass.attending === 'yes'
                    ? 'We Cannot Wait to Welcome You!'
                    : 'Your Warm Duas Are Cherished'}
                </h3>

                <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#041914]/75 p-6 text-left space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                        Honored Guest
                      </p>
                      <p className="font-serif-editorial text-xl sm:text-2xl text-[#FBF8F1]">
                        {submittedPass.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                        Pass Reference
                      </p>
                      <p className="font-mono text-sm text-[#F3E5AB]">{submittedPass.passId}</p>
                    </div>
                  </div>

                  {submittedPass.attending === 'yes' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                          Party Size
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[#FBF8F1]">
                          <Users className="h-4 w-4 text-[#D4AF37]" />
                          <span>{submittedPass.guests} Guest(s)</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                          Confirmed Events
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {submittedPass.events.map((ev) => (
                            <span
                              key={ev}
                              className="rounded-full border border-[#D4AF37]/45 bg-[#0B3B2E] px-2.5 py-0.5 text-[11px] text-[#F3E5AB]"
                            >
                              {ev}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="font-serif-editorial italic text-base text-[#FBF8F1]/80">
                      Thank you for letting us know. You will be deeply missed at the celebrations in {couple.city}.
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-[#D4AF37]/20 text-xs text-[#FBF8F1]/70">
                    <span>
                      {couple.groomFirst} &amp; {couple.brideFirst} · {couple.mainDateDisplay}
                    </span>
                    <span className="font-display text-[#D4AF37]">{couple.monogram}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B8912D] via-[#E7CE7A] to-[#B8912D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#041914] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save Pass</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedPass(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#041914]/70 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Submit Another RSVP</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Live Guestbook & Duas Wall */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 royal-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
              <div className="flex items-center gap-2.5">
                <MessageCircleHeart className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="font-display text-xl text-[#F3E5AB]">Blessings &amp; Duas</h3>
              </div>
              <span className="rounded-full border border-[#D4AF37]/35 bg-[#041914]/75 px-3 py-0.5 text-[11px] text-[#F3E5AB]">
                {wishes.length} Wishes
              </span>
            </div>

            <div className="mt-5 max-h-[470px] space-y-4 overflow-y-auto pr-1">
              {wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-[#041914]/65 p-4 transition-colors hover:border-[#D4AF37]/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm text-[#F3E5AB]">{wish.name}</p>
                      <p className="text-[11px] text-[#D4AF37]/80">{wish.relation}</p>
                    </div>
                    <span className="text-[10px] text-[#FBF8F1]/50">{wish.createdAt}</span>
                  </div>
                  <p className="mt-2.5 font-serif-editorial italic text-base leading-relaxed text-[#FBF8F1]/85">
                    “{wish.message}”
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
