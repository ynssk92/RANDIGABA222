import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Room } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Rooms: React.FC = () => {
  const { language, rooms, setActiveRoomModal, openBookingForRoom } = useApp();
  const [activePhotoByRoom, setActivePhotoByRoom] = useState<Record<string, number>>({});

  const title = {
    en: 'Rooms for unhurried days.',
    fr: 'Des chambres pour suspendre le temps.',
    ar: 'غرف لأيام متأنية بلا عناء.',
  };

  const subtitle = {
    en: 'Restored with earthen pisé walls, tactile raw Moroccan linen, private bathrooms, and quiet street or courtyard views.',
    fr: 'Restaurées en pisé traditionnel, lin brut marocain, salles d’eau privatives et vues sereines sur la rue ou le patio central.',
    ar: 'رُممت بجدران الطين العازلة، والكتان المغربي الطبيعي، وحمامات خاصة، مع إطلالات هادئة على الشارع أو الفناء المركزي.',
  };

  const setRoomPhoto = (roomId: string, index: number) => {
    setActivePhotoByRoom((prev) => ({ ...prev, [roomId]: index }));
  };

  return (
    <section id="rooms" className="relative py-24 md:py-36 bg-[#EFE8DA] text-[#24241F]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold mb-3 block">
            06 · THE SLEEPING SANCTUARIES
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight text-[#24241F] mb-4">
            {title[language]}
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#24241F]/75 leading-relaxed">
            {subtitle[language]}
          </p>
        </div>

        {/* Editorial Catalogue of Rooms */}
        <div className="space-y-24 md:space-y-32">
          {rooms.map((room: Room, index: number) => {
            const isReversed = index % 2 === 1;
            const gallery = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];
            const activeIndex = (activePhotoByRoom[room.id] ?? 0) % gallery.length;
            const currentImage = gallery[activeIndex] || room.image;

            const handlePrev = (e: React.MouseEvent) => {
              e.stopPropagation();
              setRoomPhoto(room.id, (activeIndex - 1 + gallery.length) % gallery.length);
            };

            const handleNext = (e: React.MouseEvent) => {
              e.stopPropagation();
              setRoomPhoto(room.id, (activeIndex + 1) % gallery.length);
            };

            return (
              <div
                key={room.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Large Editorial Image + Thumbnail Strip */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className="relative overflow-hidden bg-[#D9C8AE] shadow-xs aspect-[16/11] cursor-pointer group"
                    onClick={() => setActiveRoomModal(room)}
                  >
                    <img
                      src={currentImage}
                      alt={`${room.name[language]} — ${activeIndex + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    />
                    {gallery.length > 1 && (
                      <>
                        <div className="absolute bottom-4 right-4 bg-[#24241F]/65 text-[#F7F3EA] px-2.5 py-1 text-[11px] font-sans tracking-[0.18em]">
                          {activeIndex + 1} / {gallery.length}
                        </div>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label={`Previous photo of ${room.name[language]}`}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#F7F3EA]/85 hover:bg-[#4B502E] hover:text-[#F7F3EA] text-[#24241F] transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label={`Next photo of ${room.name[language]}`}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#F7F3EA]/85 hover:bg-[#4B502E] hover:text-[#F7F3EA] text-[#24241F] transition-colors cursor-pointer"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Interactive Thumbnail Strip (4 to 8 images) */}
                  {gallery.length > 1 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 mt-3">
                      {gallery.map((imgUrl, idx) => (
                        <button
                          key={`${room.id}-thumb-${idx}`}
                          type="button"
                          onClick={() => setRoomPhoto(room.id, idx)}
                          aria-label={`${room.name[language]} photo ${idx + 1}`}
                          className={`relative aspect-[4/3] overflow-hidden bg-[#D9C8AE] cursor-pointer transition-all duration-200 ${
                            activeIndex === idx
                              ? 'ring-2 ring-[#4B502E] opacity-100'
                              : 'opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${room.name[language]} preview ${idx + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#4B502E] font-medium mb-2">
                    0{index + 1} · {room.capacity} · {room.size}
                  </span>

                  <h3 className="font-serif text-3xl sm:text-4xl text-[#24241F] font-normal mb-3">
                    {room.name[language]}
                  </h3>

                  <p className="font-serif italic text-lg text-[#4B502E] mb-4">
                    {room.tagline[language]}
                  </p>

                  <p className="font-sans text-sm sm:text-base text-[#24241F]/80 leading-relaxed mb-6">
                    {room.description[language]}
                  </p>

                  {/* Bed & Amenities Metadata as quiet unboxed text */}
                  <div className="border-t border-b border-[#4B502E]/20 py-4 my-2 text-xs font-sans text-[#24241F]/80 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#4B502E]">
                        {language === 'fr' ? 'Configuration' : language === 'ar' ? 'السرير' : 'Bed'}:
                      </span>
                      <span>{room.bed[language]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#4B502E]">
                        {language === 'fr' ? 'Salle de bain' : language === 'ar' ? 'الحمام' : 'Bath'}:
                      </span>
                      <span className="truncate">{room.bathroom[language]}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveRoomModal(room)}
                      className="px-5 py-2.5 border border-[#4B502E] text-[#4B502E] hover:bg-[#4B502E] hover:text-[#F7F3EA] text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer"
                    >
                      {language === 'fr'
                        ? 'Explorer la chambre'
                        : language === 'ar'
                        ? 'تفاصيل الغرفة'
                        : 'Explore Room'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openBookingForRoom(room.id)}
                      className="px-5 py-2.5 bg-[#4B502E] text-[#F7F3EA] hover:bg-[#414628] text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer"
                    >
                      {language === 'fr' ? 'Réserver' : language === 'ar' ? 'طلب حجز' : 'Reserve'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
