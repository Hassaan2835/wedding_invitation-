import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DEFAULT_WEDDING_CONFIG } from './data/weddingConfig';
import { royalAudio } from './utils/ambientSound';
import { GoldDustCanvas } from './components/GoldDustCanvas';
import { EnvelopeEntrance } from './components/EnvelopeEntrance';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { EventsSection } from './components/EventsSection';
import { RsvpAndWishesSection } from './components/RsvpAndWishesSection';
import { GuideAndFooter } from './components/GuideAndFooter';
import { CustomizerDrawer } from './components/CustomizerDrawer';

const COUPLE_STORAGE_KEY = 'royal_wedding_couple_v1';
const WISHES_STORAGE_KEY = 'royal_wedding_wishes_v1';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const [couple, setCouple] = useState(() => {
    try {
      const saved = localStorage.getItem(COUPLE_STORAGE_KEY);
      return saved ? { ...DEFAULT_WEDDING_CONFIG.couple, ...JSON.parse(saved) } : DEFAULT_WEDDING_CONFIG.couple;
    } catch {
      return DEFAULT_WEDDING_CONFIG.couple;
    }
  });

  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_WEDDING_CONFIG.initialWishes;
    } catch {
      return DEFAULT_WEDDING_CONFIG.initialWishes;
    }
  });

  useEffect(() => {
    document.title = `${couple.groomFirst} & ${couple.brideFirst} — The Royal Wedding Invitation`;
    try {
      localStorage.setItem(COUPLE_STORAGE_KEY, JSON.stringify(couple));
    } catch {
      // ignore storage quota errors
    }
  }, [couple]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage quota errors
    }
  }, [wishes]);

  useEffect(() => {
    return () => {
      royalAudio.stop();
    };
  }, []);

  const handleOpenEnvelope = () => {
    royalAudio.playWaxSealChime();
    const started = royalAudio.start();
    setIsPlaying(started);
    setOpened(true);
  };

  const handleToggleAudio = () => {
    const nextState = royalAudio.toggle();
    setIsPlaying(nextState);
  };

  const handleAddWish = (newWish) => {
    setWishes((prev) => [newWish, ...prev]);
  };

  const handleResetCouple = () => {
    setCouple(DEFAULT_WEDDING_CONFIG.couple);
    try {
      localStorage.removeItem(COUPLE_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen text-[#FBF8F1]">
      <GoldDustCanvas />

      <AnimatePresence mode="wait">
        {!opened && (
          <EnvelopeEntrance
            key="envelope"
            couple={couple}
            onOpen={handleOpenEnvelope}
          />
        )}
      </AnimatePresence>

      {opened && (
        <>
          <Navbar
            couple={couple}
            isPlaying={isPlaying}
            onToggleAudio={handleToggleAudio}
            onOpenCustomizer={() => setCustomizerOpen(true)}
          />

          <main className="relative z-20">
            <HeroSection couple={couple} />
            <StorySection story={DEFAULT_WEDDING_CONFIG.story} couple={couple} />
            <EventsSection events={DEFAULT_WEDDING_CONFIG.events} couple={couple} />
            <RsvpAndWishesSection
              couple={couple}
              events={DEFAULT_WEDDING_CONFIG.events}
              wishes={wishes}
              onAddWish={handleAddWish}
            />
            <GuideAndFooter
              couple={couple}
              etiquette={DEFAULT_WEDDING_CONFIG.etiquette}
              contact={DEFAULT_WEDDING_CONFIG.contact}
            />
          </main>

          <CustomizerDrawer
            isOpen={customizerOpen}
            onClose={() => setCustomizerOpen(false)}
            couple={couple}
            onUpdateCouple={setCouple}
            onReset={handleResetCouple}
          />
        </>
      )}
    </div>
  );
}
