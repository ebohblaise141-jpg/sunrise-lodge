import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/hotelData';
import { GalleryItem } from '../types';
import { LightboxModal } from '../components/LightboxModal';
import { Maximize2, Sparkles } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'reception', label: 'Reception' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'restaurant', label: 'Restaurant' },
    { id: 'garden', label: 'Garden' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    const idx = filteredItems.findIndex((i) => i.id === item.id);
    setLightboxIndex(idx !== -1 ? idx : 0);
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Banner */}
      <section className="bg-[#2C1810] text-[#FDFBF7] py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest">
            Visual Experience
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">
            Photo Gallery
          </h1>
          <p className="text-base text-[#D1C7BD] max-w-xl mx-auto font-sans">
            Take a visual tour of Sunrise Lodge—from our inviting exterior and reception to cozy guestrooms and tranquil garden restaurant.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex overflow-x-auto no-scrollbar pb-2 sm:pb-0 sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 px-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-[#2C1810] text-[#FDFBF7] shadow-md'
                  : 'bg-[#F7F3E9] text-[#65544A] hover:bg-[#EFE9DB]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-72 rounded-2xl overflow-hidden bg-[#F7F3E9] border border-[#EFE9DB] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-[#2C1810]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-[#FDFBF7]">
                <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-widest">
                  {item.category}
                </span>
                <h3 className="text-lg font-serif font-bold">{item.title}</h3>
                {item.description && (
                  <p className="text-xs text-[#EFE9DB] mt-1 line-clamp-1">
                    {item.description}
                  </p>
                )}
                <div className="mt-2 inline-flex items-center gap-1 text-xs text-[#D4AF37] font-semibold">
                  <Maximize2 className="w-3.5 h-3.5" /> View Fullscreen
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxIndex !== null}
        item={currentItem}
        onClose={() => setLightboxIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />

    </div>
  );
};
