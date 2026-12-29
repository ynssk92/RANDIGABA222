import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ArrowDown } from 'lucide-react';

const HERO_SLIDES = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-19_at_17.12.18_455a63f1.jpeg',
    alt: 'Dar Randigaba Rooftop Coffee Terrace and Observation Deck',
  },
  {
    src: '/assets/aistudio/salon-1er-etage-02_18a36f94.jpg',
    alt: 'First-floor salon with the blue Lalla Zhour door, acoustic guitar, and portraits',
  },
  {
    src: '/assets/aistudio/salon-2eme-etage-02_3acd19d8.jpg',
    alt: 'Second-floor art lounge, library, and mezzanine overlooking the central patio',
  },
  {
    src: '/assets/aistudio/la-terrasse-10_2f3c1030.jpg',
    alt: 'Morning espresso maker and Morocco travel guidebooks at Dar Randigaba',
  },
  {
    src: '/assets/aistudio/rez-de-chaussee-cuisine-09_a660208a.jpg',
    alt: 'Handwritten guest messages wall at Dar Randigaba',
  },
];

const SLIDE_DURATION_MS = 6000;

export const Hero: React.FC = () => {
  const { language, openBookingForRoom } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const content = {
    label: {
      en: 'DAR RANDIGABA · TAROUDANT, MOROCCO',
      fr: 'DAR RANDIGABA · TAROUDANT, MAROC',
      ar: 'دار رانديغابا · تارودانت، المغرب',
    },
    titleLine1: {
      en: 'Stay somewhere',
      fr: 'Séjournez dans un lieu',
      ar: 'أقِم في مكانٍ',
    },
    titleLine2: {
      en: 'with a story.',
      fr: 'qui a une histoire.',
      ar: 'ينبض بالحكايات.',
    },
    subtext: {
      en: 'An artistic Moroccan home where slow mornings, music, culture and warm hospitality meet.',
      fr: 'Une maison d’art marocaine où se croisent matins paisibles, musique, culture et hospitalité chaleureuse.',
      ar: 'بيت مغربي فني تلتقي فيه الصباحات الهادئة، وأنغام الموسيقى، والثقافة، والدفء الإنساني الأصيل.',
    },
    discoverBtn: {
      en: 'Discover the Dar',
      fr: 'Découvrir le Dar',
      ar: 'اكتشف الدار',
    },
    availabilityBtn: {
      en: 'Check Availability',
      fr: 'Vérifier la Disponibilité',
      ar: 'تحقق من التوفر',
    },
    scrollNotice: {
      en: 'Scroll to explore',
      fr: 'Faites défiler pour explorer',
      ar: 'انزل للاستكشاف',
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#24241F] text-[#F7F3EA] pt-28 pb-10">
      {/* Background Photography Slideshow with Smooth Crossfade & Ken Burns Motion */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeIndex].src}
            src={HERO_SLIDES[activeIndex].src}
            alt={HERO_SLIDES[activeIndex].alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0, scale: 1.0 }}
            transition={{
              opacity: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: SLIDE_DURATION_MS / 1000 + 1.6, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.76] contrast-[1.05] will-change-transform"
          />
        </AnimatePresence>
        {/* Editorial atmospheric gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#24241F] via-[#24241F]/40 to-[#24241F]/30 pointer-events-none" />
      </div>

      {/* Top spacer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-8 md:pt-16">
        <div className="inline-block border-b border-[#F7F3EA]/30 pb-2">
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] font-sans text-[#EFE8DA]/90">
            {content.label[language]}
          </p>
        </div>
      </div>

      {/* Main Headline & Lead Story */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full my-auto py-12 md:py-20">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.05] tracking-tight text-[#FCFBF7] text-balance mb-6">
            <span className="block italic">{content.titleLine1[language]}</span>
            <span className="block font-medium">{content.titleLine2[language]}</span>
          </h1>

          <p className="font-sans text-base sm:text-lg lg:text-xl text-[#EFE8DA]/90 font-light leading-relaxed max-w-xl mb-10">
            {content.subtext[language]}
          </p>

          {/* Understated Action Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#dar"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-[#F7F3EA] text-[#F7F3EA] hover:bg-[#F7F3EA] hover:text-[#24241F] text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              {content.discoverBtn[language]}
            </a>
            <button
              type="button"
              onClick={() => openBookingForRoom()}
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#4B502E] border border-[#4B502E] text-[#FCFBF7] hover:bg-[#414628] text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              {content.availabilityBtn[language]}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Caption, Hairline Slide Controls & Smooth Scroll Hint */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full flex items-end justify-between gap-4 border-t border-[#F7F3EA]/20 pt-4">
        <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-[#EFE8DA]/70">
          TAROUDANT · 30°28′N 8°52′W
        </span>

        {/* Hairline Slide Progress Indicators */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Hero gallery slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
              onClick={() => setActiveIndex(idx)}
              className="relative py-2 cursor-pointer group"
            >
              <span className="block w-7 sm:w-10 h-[2px] bg-[#F7F3EA]/30 overflow-hidden">
                {activeIndex === idx && (
                  <motion.span
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    className="block h-full w-full origin-left bg-[#FCFBF7]"
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <a
          href="#intro"
          className="group flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-[#EFE8DA]/70 hover:text-[#FCFBF7] transition-colors"
        >
          <span className="hidden sm:inline">{content.scrollNotice[language]}</span>
          <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};
