import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TAROUDANT_SLIDES = [
  {
    src: '/assets/aistudio/20240311_145805-01-01_07dfb0e1.jpeg',
    alt: 'Ancient mud-brick ramparts and arched wooden gate of Taroudant',
    caption: { en: 'SAADIAN RAMPARTS · MEDINA GATE', fr: 'REMPARTS SAADIENS · PORTE DE LA MÉDINA', ar: 'الأسوار السعدية · باب المدينة' },
    position: 'object-center',
  },
  {
    src: '/assets/aistudio/20241222_160204_cd5f6853.jpg',
    alt: 'Snow-capped High Atlas mountains behind a palm-lined avenue in Taroudant',
    caption: { en: 'HIGH ATLAS HORIZON · TAROUDANT', fr: 'HORIZON DU HAUT ATLAS · TAROUDANT', ar: 'أفق الأطلس الكبير · تارودانت' },
    position: 'object-[center_42%]',
  },
  {
    src: '/assets/aistudio/20240318_230353-01_f159a03c.jpeg',
    alt: 'Taroudant crenellated rampart walls framed through a brick archway',
    caption: { en: 'ARCHWAY & OLD WALLS', fr: 'ARCHE & VIEILLES MURAILLES', ar: 'قوس الحجر والأسوار العتيقة' },
    position: 'object-center',
  },
  {
    src: '/assets/aistudio/20230417_190018-01_e2c65e02.jpeg',
    alt: 'Warm sunset over ochre walls and cyclists in Taroudant',
    caption: { en: 'DUSK & CYCLISTS · MEDINA STREET', fr: 'CRÉPUSCULE & VÉLOS · RUE DE LA MÉDINA', ar: 'غروب الشمس ودراجات المدينة' },
    position: 'object-bottom',
  },
  {
    src: '/assets/aistudio/20230514_194511-01_92c7eb87.jpeg',
    alt: 'Golden sunlight filtering through trees along Taroudant avenue',
    caption: { en: 'GOLDEN MORNING LIGHT', fr: 'LUMIÈRE DORÉE DU MATIN', ar: 'ضوء الصباح الذهبي' },
    position: 'object-[center_60%]',
  },
  {
    src: '/assets/aistudio/20240311_145810-01_d0b13751.jpeg',
    alt: 'Historic scalloped horseshoe arch and weathered cedar door in Taroudant',
    caption: { en: 'SCALLOPED ARCH & CEDAR GATE', fr: 'ARC POLYLOBÉ & PORTE EN CÈDRE', ar: 'القوس المغربي وباب الأرز العتيق' },
    position: 'object-center',
  },
  {
    src: '/assets/aistudio/20240311_145823-01_9c741271.jpeg',
    alt: 'Ornate traditional lantern mounted on the sunlit ramparts of Taroudant',
    caption: { en: 'RAMPARTS LANTERN DETAIL', fr: 'LANTERNE DES REMPARTS', ar: 'فانوس الأسوار التاريخية' },
    position: 'object-center',
  },
];

const SLIDE_DURATION_MS = 5500;

export const TaroudantTimeline: React.FC = () => {
  const { language, timeline } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TAROUDANT_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TAROUDANT_SLIDES.length) % TAROUDANT_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TAROUDANT_SLIDES.length);
  };

  const title = {
    en: 'Taroudant, slowly.',
    fr: 'Taroudant, au ralenti.',
    ar: 'تارودانت، بتمهل وتؤدة.',
  };

  const narrative = {
    en: 'Encircled by eight kilometers of intact terracotta-hued ramparts dating to the Saadian dynasty, Taroudant is known to locals as the heart of the Souss. Free of tour buses and commercial hurriedness, life unfolds here at the rhythm of the sun, wandering bicycles, and the sweet perfume of eucalyptus and orange groves.',
    fr: 'Ceinte de huit kilomètres de remparts ocre intacts hérités des Saadiens, Taroudant est le cœur battant du Souss. Épargnée par le tourisme de masse et la frénésie, la vie s’y écoule au rythme du soleil, des vélos nonchalants et des effluves d’eucalyptus et d’orangers en fleur.',
    ar: 'تطوقها ثمانية كيلومترات من الأسوار الطينية التاريخية العريقة التي شيدها السعديون؛ تارودانت هي نبض وادي سوس الأصيل. بعيداً عن صخب الحافلات السياحية، تنساب الحياة فيها بهدوء على إيقاع حركة الشمس، ودراجات الأهالي، وشذى أشجار الكالبتوس وزهر النارنج.',
  };

  const currentSlide = TAROUDANT_SLIDES[activeIndex];

  return (
    <section id="taroudant" className="relative py-24 md:py-36 bg-[#EFE8DA] text-[#24241F]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Editorial Magazine Opener */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-28">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold mb-3 block">
              10 · THE DESTINATION
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight text-[#24241F] mb-6">
              {title[language]}
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#24241F]/80 leading-relaxed">
              {narrative[language]}
            </p>
            <div className="mt-8 pt-6 border-t border-[#4B502E]/20 flex items-center gap-6 text-xs font-sans tracking-widest uppercase text-[#4B502E]">
              <span>8 KM WALLS</span>
              <span aria-hidden="true">·</span>
              <span>5 SAADIAN GATES</span>
              <span aria-hidden="true">·</span>
              <span>SOUSS VALLEY</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative group overflow-hidden bg-[#D9C8AE] shadow-xs aspect-[4/5] max-h-[600px] w-full">
              <AnimatePresence mode="sync">
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1.01 }}
                  exit={{ opacity: 0, scale: 1.0 }}
                  transition={{
                    opacity: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: SLIDE_DURATION_MS / 1000 + 1.3, ease: 'easeOut' },
                  }}
                  className={`absolute inset-0 w-full h-full object-cover ${currentSlide.position} will-change-transform`}
                />
              </AnimatePresence>

              {/* Subtle Navigation Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Taroudant photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#F7F3EA]/80 hover:bg-[#4B502E] hover:text-[#F7F3EA] text-[#24241F] transition-colors opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Taroudant photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#F7F3EA]/80 hover:bg-[#4B502E] hover:text-[#F7F3EA] text-[#24241F] transition-colors opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>

              {/* Counter Badge */}
              <div className="absolute bottom-3 right-3 z-10 bg-[#24241F]/65 text-[#F7F3EA] px-2.5 py-1 text-[11px] font-sans tracking-[0.18em]">
                {activeIndex + 1} / {TAROUDANT_SLIDES.length}
              </div>
            </div>

            {/* Caption + Hairline Slide Progress */}
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px] font-sans tracking-[0.2em] uppercase text-[#4B502E]">
                <span>{currentSlide.caption[language]}</span>
                <span>MEDINA OF TAROUDANT</span>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Taroudant photo slides">
                {TAROUDANT_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    aria-label={`Show photo ${idx + 1}: ${slide.alt}`}
                    onClick={() => setActiveIndex(idx)}
                    className="flex-1 py-1.5 cursor-pointer"
                  >
                    <span className="block w-full h-[2px] bg-[#4B502E]/20 overflow-hidden">
                      {activeIndex === idx && (
                        <motion.span
                          key={`taroudant-progress-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                          className="block h-full w-full origin-left bg-[#4B502E]"
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 48 Hours in Taroudant Editorial Timeline */}
        <div className="border-t border-[#4B502E]/20 pt-16">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold mb-2 block">
              CURATED ITINERARY
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#24241F] font-normal">
              {language === 'fr'
                ? '48 Heures à Taroudant : Le fil de la journée'
                : language === 'ar'
                ? '48 ساعة في تارودانت: إيقاع يوم مثالي'
                : '48 Hours in Taroudant: The Daily Thread'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeline.map((event, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#F7F3EA] border border-[#4B502E]/15 flex flex-col justify-between group hover:border-[#4B502E]/50 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between mb-3 border-b border-[#4B502E]/15 pb-2">
                    <span className="font-serif text-3xl text-[#4B502E] font-medium tracking-tight">
                      {event.time}
                    </span>
                    <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#4B502E]/80">
                      {event.tag[language]}
                    </span>
                  </div>

                  <h4 className="font-serif text-xl text-[#24241F] mb-3 leading-snug">
                    {event.title[language]}
                  </h4>

                  <p className="font-sans text-xs sm:text-sm text-[#24241F]/75 leading-relaxed">
                    {event.description[language]}
                  </p>
                </div>

                <div className="mt-6 pt-3 text-[11px] font-sans tracking-widest uppercase text-[#4B502E]/60">
                  STOP 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
