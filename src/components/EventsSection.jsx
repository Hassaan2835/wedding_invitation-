import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Shirt, Sparkles, ExternalLink, Download } from 'lucide-react';
import { EventArtworkBanner, RoyalDivider } from './RoyalOrnaments';
import { downloadICS, getGoogleCalendarUrl } from '../utils/calendar';

export function EventsSection({ events, couple }) {
  const [selectedId, setSelectedId] = useState('all');

  const visibleEvents =
    selectedId === 'all' ? events : events.filter((ev) => ev.id === selectedId);

  return (
    <section id="events" className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#041914]/45">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs uppercase tracking-[0.32em] text-[#D4AF37]">
            The Royal Itinerary
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-gold-foil">
            Wedding Celebrations
          </h2>
          <p className="mt-3 font-serif-editorial italic text-base sm:text-lg text-[#FBF8F1]/75 max-w-xl mx-auto">
            Four unforgettable evenings steeped in heritage, poetry, and hospitality
          </p>
          <RoyalDivider />
        </motion.div>

        {/* Event Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <button
            onClick={() => setSelectedId('all')}
            className={`rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-all cursor-pointer ${
              selectedId === 'all'
                ? 'bg-gradient-to-r from-[#B8912D] via-[#E7CE7A] to-[#B8912D] text-[#041914] font-semibold shadow-lg'
                : 'border border-[#D4AF37]/40 bg-[#06231D]/70 text-[#F3E5AB] hover:border-[#F3E5AB]'
            }`}
          >
            All 4 Events
          </button>
          {events.map((ev) => (
            <button
              key={ev.id}
              onClick={() => setSelectedId(ev.id)}
              className={`rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-all cursor-pointer ${
                selectedId === ev.id
                  ? 'bg-gradient-to-r from-[#B8912D] via-[#E7CE7A] to-[#B8912D] text-[#041914] font-semibold shadow-lg'
                  : 'border border-[#D4AF37]/40 bg-[#06231D]/70 text-[#F3E5AB] hover:border-[#F3E5AB]'
              }`}
            >
              {ev.name}
            </button>
          ))}
        </div>

        {/* Event Cards Grid */}
        <div
          className={`mt-12 grid gap-8 ${
            visibleEvents.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleEvents.map((ev, index) => (
            <motion.article
              key={ev.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="royal-card overflow-hidden rounded-3xl flex flex-col"
            >
              {/* Bespoke Artwork Header */}
              <div className="relative h-52 sm:h-56 overflow-hidden border-b border-[#D4AF37]/30">
                <EventArtworkBanner eventId={ev.id} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041914] via-[#041914]/35 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#D4AF37]/55 bg-[#041914]/80 px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] backdrop-blur-sm">
                    Event 0{events.findIndex((item) => item.id === ev.id) + 1}
                  </span>
                  <span className="font-arabic text-xl sm:text-2xl text-[#F3E5AB] drop-shadow">
                    {ev.urduTitle}
                  </span>
                </div>

                {/* Title over banner */}
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="font-display text-3xl sm:text-4xl text-gold-foil">
                    {ev.name}
                  </h3>
                  <p className="mt-0.5 font-serif-editorial italic text-sm sm:text-base text-[#FBF8F1]/90">
                    {ev.tagline}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-6">
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div>
                      <p className="font-semibold text-[#F3E5AB]">{ev.date}</p>
                      <p className="text-[#FBF8F1]/75">{ev.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div>
                      <p className="font-semibold text-[#F3E5AB]">{ev.venue}</p>
                      <p className="text-[#FBF8F1]/75">{ev.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div className="flex-1">
                      <p className="font-semibold text-[#F3E5AB]">Attire Palette</p>
                      <p className="text-[#FBF8F1]/75">{ev.dressCode}</p>
                      <div className="mt-2 flex items-center gap-2">
                        {ev.swatches.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="h-5 w-5 rounded-full border border-[#F3E5AB]/50 shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#041914]/55 p-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Evening Highlights</span>
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#FBF8F1]/85">
                      {ev.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#D4AF37]/20">
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#041914]/70 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F3E5AB] hover:border-[#F3E5AB] hover:bg-[#D4AF37]/15 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>

                  <a
                    href={getGoogleCalendarUrl(ev, { couple })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#041914]/70 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F3E5AB] hover:border-[#F3E5AB] hover:bg-[#D4AF37]/15 transition-colors"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Google Cal</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => downloadICS(ev, { couple })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#041914]/70 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F3E5AB] hover:border-[#F3E5AB] hover:bg-[#D4AF37]/15 transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>.ICS</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
