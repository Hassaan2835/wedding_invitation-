import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { RoyalDivider } from './RoyalOrnaments';

export function StorySection({ story, couple }) {
  return (
    <section id="story" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-xs uppercase tracking-[0.32em] text-[#D4AF37]">
            Written in Destiny
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-gold-foil">
            Our Journey Together
          </h2>
          <p className="mt-3 font-serif-editorial italic text-base sm:text-lg text-[#FBF8F1]/75 max-w-xl mx-auto">
            Every chapter leading {couple.groomFirst} &amp; {couple.brideFirst} to this blessed union
          </p>
          <RoyalDivider />
        </motion.div>

        <div className="relative mt-14">
          {/* Central gold vertical line on desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D4AF37]/60 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-12">
            {story.map((chapter, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={chapter.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Diamond Node on Centerline */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37] bg-[#041914] shadow-[0_0_20px_rgba(212,175,55,0.4)] z-10"
                    aria-hidden="true"
                  >
                    <Heart className="h-4 w-4 text-[#F3E5AB] fill-[#D4AF37]/40" />
                  </div>

                  {/* Card */}
                  <div className={`w-full md:w-[45%] ${isLeft ? 'md:pr-4' : 'md:pl-4'}`}>
                    <div className="royal-card rounded-2xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
                      <span className="inline-block rounded-full border border-[#D4AF37]/45 bg-[#041914]/70 px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB]">
                        {chapter.year}
                      </span>
                      <h3 className="mt-4 font-display text-xl sm:text-2xl text-[#F3E5AB]">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#D4AF37]/85">
                        {chapter.subtitle}
                      </p>
                      <p className="mt-3 font-serif-editorial text-base sm:text-lg leading-relaxed text-[#FBF8F1]/85">
                        {chapter.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
