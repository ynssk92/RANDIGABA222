import React from 'react';
import { useApp } from '../context/AppContext';

export const Rooftop: React.FC = () => {
  const { language } = useApp();

  const title = {
    en: 'Above the red walls, from sunrise to starlight.',
    fr: 'Au-dessus des remparts, de l’aube aux étoiles.',
    ar: 'فوق أسوار تارودانت، من شروق الشمس حتى النجوم.',
  };

  const paragraph = {
    en: 'By day, take in sweeping views of Taroudant’s ancient ramparts and the snow-dusted High Atlas. When evening settles, the terrace glows with amber light—gather around the Fresh & Tasty coffee bar, sink into the white cushioned sofas beneath vintage blues portraits, and linger over mint tea or a quiet night under the stars.',
    fr: 'Le jour, admirez la vue dégagée sur les remparts de Taroudant et les sommets du Haut Atlas. À la tombée de la nuit, la terrasse s’illumine d’une lueur ambrée : retrouvez le comptoir Fresh & Tasty Coffee, les banquettes blanches sous les portraits de blues, un thé à la menthe ou une soirée paisible sous les étoiles.',
    ar: 'نهاراً، استمتع بإطلالة بانورامية على أسوار تارودانت التاريخية وقمم الأطلس الكبير. وعندما يحل المساء، تتوهج الشرفة بضوء دافئ حول ركن القهوة والأرائك البيضاء المريحة وصور موسيقى البلوز، لأمسيات هادئة مع الشاي بالنعناع تحت السماء المرصعة بالنجوم.',
  };

  const caption = {
    en: 'THE ROOFTOP TERRACE · COFFEE BAR & NIGHT LOUNGE',
    fr: 'LE TOIT-TERRASSE · BAR À CAFÉ & SALON DU SOIR',
    ar: 'شرفة السطح · ركن القهوة وسهرة المساء',
  };

  const indicators = [
    { en: 'High Atlas Views', fr: 'Vue Haut Atlas', ar: 'إطلالة الأطلس الكبير' },
    { en: 'Espresso & Mint Tea', fr: 'Expresso & Thé à la Menthe', ar: 'قهوة وشاي بالنعناع' },
    { en: 'Blues & Starlit Nights', fr: 'Blues & Nuits Étoilées', ar: 'موسيقى وسهرات تحت النجوم' },
  ];

  return (
    <section id="rooftop" className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden bg-[#24241F] text-[#F7F3EA] py-24 md:py-36">
      {/* Full-width photography with subtle scale motion */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/aistudio/la-terrasse-47_77800a8f.jpg"
          alt="Warmly lit evening rooftop terrace lounge and Fresh & Tasty coffee bar at Dar Randigaba"
          className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.06] scale-102 hover:scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Soft editorial contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#24241F]/90 via-[#24241F]/45 to-[#24241F]/55" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center flex flex-col items-center">
        {/* Editorial Top Tag */}
        <div className="inline-block border-b border-[#F7F3EA]/35 pb-2 mb-6">
          <span className="text-xs uppercase tracking-[0.28em] font-sans text-[#EFE8DA]/95">
            {caption[language]}
          </span>
        </div>

        {/* Large Title Overlay */}
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight text-[#FCFBF7] text-balance mb-8">
          {title[language]}
        </h2>

        {/* Editorial Paragraph */}
        <p className="font-sans text-base sm:text-lg text-[#EFE8DA]/90 font-light leading-relaxed max-w-2xl text-balance mb-10">
          {paragraph[language]}
        </p>

        {/* Quiet Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-sans tracking-[0.2em] uppercase text-[#EFE8DA]/80 border-t border-[#F7F3EA]/20 pt-5">
          {indicators.map((item, idx) => (
            <React.Fragment key={item.en}>
              <span>{item[language]}</span>
              {idx < indicators.length - 1 && <span aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
