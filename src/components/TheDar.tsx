import React from 'react';
import { useApp } from '../context/AppContext';

export const TheDar: React.FC = () => {
  const { language } = useApp();

  const title = {
    en: 'Inside Dar Randigaba',
    fr: 'Au Cœur de Dar Randigaba',
    ar: 'في أرجاء دار رانديغابا',
  };

  const subtitle = {
    en: 'Two sunlit floors connected by painted blue woodwork, hand-forged ironwork windows, a shared kitchen, and art on every wall.',
    fr: 'Deux étages baignés de lumière reliés par des boiseries bleues, des fenêtres en fer forgé, une cuisine commune et de l’art à chaque mur.',
    ar: 'طابقان مشرقان تترابط فيهما الأبواب الزرقاء العتيقة، ونوافذ الحديد المطروق، والمطبخ المشترك، واللوحات الفنية في كل زاوية.',
  };

  const captions = {
    malika: {
      en: 'LALLA MALIKA · SECOND FLOOR ROOM',
      fr: 'LALLA MALIKA · CHAMBRE DU 2E ÉTAGE',
      ar: 'لالة مليكة · غرفة الطابق الثاني',
    },
    kitchen: {
      en: 'GROUND FLOOR · SHARED KITCHEN & NOTES',
      fr: 'REZ-DE-CHAUSSÉE · CUISINE & SOUVENIRS',
      ar: 'الطابق الأرضي · المطبخ المشترك والذكريات',
    },
    zhour: {
      en: 'LALLA ZHOUR · EN-SUITE & BLUE DOOR',
      fr: 'LALLA ZHOUR · PORTE BLEUE & SALLE D’EAU',
      ar: 'لالة الزهور · الباب الأزرق والحمام',
    },
    rokaya: {
      en: 'LALLA ROKAYA · WROUGHT-IRON WINDOW',
      fr: 'LALLA ROKAYA · FER FORGÉ & LUMIÈRE',
      ar: 'لالة رقية · نافذة الحديد المطروق',
    },
  };

  const story = {
    heading: {
      en: 'Craft, warmth & lived-in character',
      fr: 'Artisanat, chaleur & âme vivante',
      ar: 'حرفية، دفء وروح حقيقية',
    },
    paragraph1: {
      en: 'From the weathered cobalt doors and hand-forged grille windows looking onto the central lounges, every floor carries the quiet character of a real Taroudant home.',
      fr: 'Des portes bleu cobalt patinées aux grilles en fer forgé ouvrant sur les salons centraux, chaque étage reflète le caractère authentique d’une vraie maison de Taroudant.',
      ar: 'من الأبواب الزرقاء المعتقة إلى النوافذ المزخرفة بالحديد المطروق المطلة على الصالونات المركزية، يحمل كل طابق روح بيت تارودانتي أصيل.',
    },
    paragraph2: {
      en: 'Downstairs, the communal kitchen welcomes early espresso, loose-leaf tea, vintage Django posters, and walls filled with handwritten notes left by travelers from around the world.',
      fr: 'En bas, la cuisine partagée accueille le café du matin, le thé, des affiches de Django Reinhardt et des murs couverts de mots laissés par les voyageurs du monde entier.',
      ar: 'في الطابق الأرضي، يرحب المطبخ المشترك بالقهوة الصباحية، والشاي، وملصقات الجاز الكلاسيكي، وجدران تزينها رسائل المسافرين المكتوبة بخط اليد من كل أنحاء العالم.',
    },
  };

  const highlights = [
    {
      en: '4 Private Rooms · 2 Floors',
      fr: '4 Chambres Privées · 2 Étages',
      ar: '4 غرف خاصة · طابقان',
    },
    {
      en: 'Communal Kitchen',
      fr: 'Cuisine Commune',
      ar: 'مطبخ مشترك',
    },
    {
      en: 'Cobalt Wood & Ironwork',
      fr: 'Boiseries & Fer Forgé',
      ar: 'خشب أزرق وحديد مطروق',
    },
  ];

  return (
    <section id="dar" className="relative py-24 md:py-36 bg-[#EFE8DA] text-[#24241F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold mb-3 block">
            03 · ARCHITECTURE & ATMOSPHERE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight text-[#24241F] mb-4">
            {title[language]}
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#24241F]/75 leading-relaxed">
            {subtitle[language]}
          </p>
        </div>

        {/* Editorial Overlapping Magazine Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Block: Wide Bedroom Feature + Kitchen & En-Suite Pair */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative group overflow-hidden bg-[#D9C8AE]">
              <img
                src="/assets/aistudio/2eme-etage-chambre-lala-malika-26_8ff712d4.jpg"
                alt="Lalla Malika second-floor room with blue-shuttered wrought-iron internal window and soft linen bedding"
                className="w-full aspect-[3/2] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-sans tracking-[0.2em] uppercase text-[#4B502E]">
              <span>{captions.malika[language]}</span>
              <span className="text-[#24241F]/60">01</span>
            </div>

            {/* Secondary Image Cluster */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-6 items-start">
              <div className="sm:col-span-7 space-y-3">
                <div className="relative group overflow-hidden bg-[#D9C8AE]">
                  <img
                    src="/assets/aistudio/rez-de-chaussee-cuisine-21_aab06bfa.jpg"
                    alt="Ground-floor communal kitchen with coffee grinder, green door, Django Reinhardt poster, and handwritten guest messages"
                    className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-sans tracking-[0.2em] uppercase text-[#4B502E]">
                  <span>{captions.kitchen[language]}</span>
                  <span className="text-[#24241F]/60">02</span>
                </div>
              </div>

              <div className="sm:col-span-5 space-y-3 sm:mt-10">
                <div className="relative group overflow-hidden bg-[#D9C8AE]">
                  <img
                    src="/assets/aistudio/1er-etage-chambre-lala-zhour-18_b83b44f9.jpg"
                    alt="Lalla Zhour en-suite bathroom featuring a weathered turquoise-blue wooden door and wooden towel ladder"
                    className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-sans tracking-[0.2em] uppercase text-[#4B502E]">
                  <span>{captions.zhour[language]}</span>
                  <span className="text-[#24241F]/60">03</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Offset Vertical Ironwork Feature & Curatorial Prose */}
          <div className="lg:col-span-5 space-y-8 lg:pt-14">
            <div className="space-y-3">
              <div className="relative group overflow-hidden bg-[#D9C8AE]">
                <img
                  src="/assets/aistudio/2eme-etage-chambre-lala-rokaya-25_150a6131.jpg"
                  alt="Warm interior view of Lalla Rokaya room framed by a cobalt-blue wrought-iron window grille"
                  className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="flex items-center justify-between text-xs font-sans tracking-[0.2em] uppercase text-[#4B502E]">
                <span>{captions.rokaya[language]}</span>
                <span className="text-[#24241F]/60">04</span>
              </div>
            </div>

            <div className="border-t border-[#4B502E]/20 pt-6 space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#24241F] font-normal">
                {story.heading[language]}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-[#24241F]/80">
                {story.paragraph1[language]}
              </p>
              <p className="font-sans text-sm leading-relaxed text-[#24241F]/75">
                {story.paragraph2[language]}
              </p>
              <div className="pt-4 border-t border-[#4B502E]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-sans tracking-[0.18em] uppercase text-[#4B502E]">
                {highlights.map((item, idx) => (
                  <React.Fragment key={item.en}>
                    <span>{item[language]}</span>
                    {idx < highlights.length - 1 && <span aria-hidden="true">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
