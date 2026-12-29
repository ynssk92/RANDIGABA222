import React from 'react';
import { useApp } from '../context/AppContext';

export const EditorialIntro: React.FC = () => {
  const { language } = useApp();

  const content = {
    label: {
      en: 'A HOUSE WITH A SOUL',
      fr: 'UNE MAISON HABITÉE D’UNE ÂME',
      ar: 'بيت ينبض بروح حية',
    },
    titleLine1: {
      en: 'More than a place',
      fr: 'Bien plus qu’un lieu',
      ar: 'أكثر من مجرد ملاذ',
    },
    titleLine2: {
      en: 'to spend the night.',
      fr: 'où passer la nuit.',
      ar: 'لقضاء ليلة عابرة.',
    },
    paragraph1: {
      en: 'Dar Randigaba is situated just outside the walls of Taroudant, a friendly, laid back market town less than 10 minutes walk, an hour’s drive from Agadir.',
      fr: 'Dar Randigaba est situé juste à l’extérieur des remparts de Taroudant, une ville marchande conviviale et détendue à moins de 10 minutes à pied, et à une heure de route d’Agadir.',
      ar: 'تقع دار رانديغابا مباشرة خارج أسوار تارودانت، المدينة الهادئة والودودة ذات الأسواق التقليدية، على بُعد أقل من 10 دقائق سيراً على الأقدام وساعة واحدة بالسيارة من أكادير.',
    },
    paragraph2: {
      en: 'This guest house is a comfortable, relaxed and fun place to stay while visiting Taroudant. With two floors, each with two double rooms, plus a triple room it can easily hold up to 10 people. In addition there is a terrace from which there is a beautiful view of both the High Atlas mountain range and the walls which run around Taroudant. The terrace is a great place to hangout if you want to try a night out under the stars.',
      fr: 'Cette maison d’hôtes est un lieu confortable, détendu et chaleureux pour séjourner à Taroudant. Répartie sur deux étages comprenant chacun deux chambres doubles ainsi qu’une chambre triple, elle peut facilement accueillir jusqu’à 10 personnes. Elle dispose également d’une terrasse offrant une vue magnifique sur la chaîne du Haut Atlas et les remparts de Taroudant — un endroit idéal pour se détendre ou passer une soirée sous les étoiles.',
      ar: 'تُعد دار الضيافة هذه مكاناً مريحاً، وهادئاً، وممتعاً للإقامة أثناء زيارة تارودانت. تضم طابقين، يحتوي كل منهما على غرفتين مزدوجتين، بالإضافة إلى غرفة ثلاثية، مما يتيح استيعاب ما يصل إلى 10 أشخاص بكل راحة. كما تتوفر شرفة تطل على منظر بديع لسلسلة جبال الأطلس الكبير والأسوار المحيطة بتارودانت، وهي مكان رائع للاسترخاء أو قضاء أمسية تحت النجوم.',
    },
    paragraph3: {
      en: 'A communal kitchen is available if guests wish to cook for themselves although full catering, including traditional Moroccan meals such as different types of Tagine, Couscous and fish dishes, cookery courses, can be provided upon request.',
      fr: 'Une cuisine commune est à votre disposition si vous souhaitez cuisiner vous-même, tandis qu’un service complet de restauration — incluant des plats marocains traditionnels tels que diverses variétés de tajines, couscous et plats de poisson, ainsi que des cours de cuisine — peut être proposé sur demande.',
      ar: 'يتوفر مطبخ مشترك للضيوف الراغبين في الطهي بأنفسهم، كما يمكن توفير خدمة إطعام متكاملة عند الطلب تشمل الأطباق المغربية التقليدية مثل أنواع الطاجين المتعددة، والكسكس، وأطباق السمك، بالإضافة إلى دروس في فن الطبخ.',
    },
    caption: {
      en: 'DAR RANDIGABA · TAROUDANT',
      fr: 'DAR RANDIGABA · TAROUDANT',
      ar: 'دار رانديغابا · تارودانت',
    }
  };

  return (
    <section id="intro" className="relative py-24 md:py-36 bg-[#F7F3EA] text-[#24241F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Generous negative space & Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold mb-4 block">
              {content.label[language]}
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-[#24241F] mb-8 text-balance">
              <span className="block">{content.titleLine1[language]}</span>
              <span className="block italic text-[#4B502E]">{content.titleLine2[language]}</span>
            </h2>

            <div className="space-y-6 text-[#24241F]/80 font-sans text-base sm:text-lg leading-relaxed max-w-xl">
              <p>{content.paragraph1[language]}</p>
              <p>{content.paragraph2[language]}</p>
              <p>{content.paragraph3[language]}</p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#4B502E]/20 flex items-center gap-8 text-xs font-sans tracking-[0.16em] uppercase text-[#4B502E]">
              <span>Vernacular Adobe</span>
              <span aria-hidden="true">·</span>
              <span>Atlas Cedar</span>
              <span aria-hidden="true">·</span>
              <span>Slow Living</span>
            </div>
          </div>

          {/* Right Column: Architectural Magazine Vertical Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative group overflow-hidden bg-[#EFE8DA] shadow-xs">
              <img
                src="/assets/aistudio/facade-randigaba-04_62065cf9.jpg"
                alt="Dar Randigaba facade with cobalt blue door #110, wrought-iron sign, and Welcome Home threshold"
                className="w-full aspect-[3/4] object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-103"
              />
            </div>
            {/* Small subtle caption as specified */}
            <div className="mt-3 flex items-center justify-between text-[11px] font-sans tracking-[0.2em] uppercase text-[#4B502E]/80">
              <span>{content.caption[language]}</span>
              <span>Welcome Home</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
