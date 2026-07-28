import React, { useState } from 'react';
import { Room } from '../types';
import { Wind, Tv, Wifi, Bath, Users, Maximize, BedDouble, Check, Share2, MessageCircle } from 'lucide-react';
import { SocialShareModal } from './SocialShareModal';
import { HOTEL_INFO } from '../data/hotelData';

interface RoomCardProps {
  room: Room;
  onBookNow: (room: Room) => void;
  onShareRoom?: (room: Room) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onBookNow, onShareRoom }) => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Helper icon map for feature pills
  const getFeatureIcon = (feature: string) => {
    const lower = feature.toLowerCase();
    if (lower.includes('air conditioning')) return <Wind className="w-3.5 h-3.5" />;
    if (lower.includes('tv')) return <Tv className="w-3.5 h-3.5" />;
    if (lower.includes('wi-fi') || lower.includes('wifi')) return <Wifi className="w-3.5 h-3.5" />;
    if (lower.includes('bathroom')) return <Bath className="w-3.5 h-3.5" />;
    return <Check className="w-3.5 h-3.5" />;
  };

  const whatsappMessage = encodeURIComponent(
    `Hello ${HOTEL_INFO.name}! I am interested in booking the ${room.name} (₦${room.priceNaira.toLocaleString()}/night). Could you please check availability for me?`
  );
  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappPhone}?text=${whatsappMessage}`;

  return (
    <>
      <div className="group bg-white rounded-[32px] overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full">
        
        {/* Room Image Container */}
        <div className="relative h-52 sm:h-60 overflow-hidden bg-stone-100">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#3d2b1f]/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md flex items-center gap-1.5">
            <span className="text-[#d4af37] font-bold text-sm">₦{room.priceNaira.toLocaleString()}</span>
            <span className="text-[11px] text-stone-300">/ night</span>
          </div>

          {/* Social Share & WhatsApp Action overlay buttons */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-1.5">
            <button
              onClick={() => {
                if (onShareRoom) onShareRoom(room);
                else setIsShareModalOpen(true);
              }}
              className="p-2 rounded-full bg-white/90 backdrop-blur-md text-[#3d2b1f] hover:bg-[#d4af37] hover:text-white transition-all shadow-md cursor-pointer"
              title="Share this room"
              aria-label="Share room"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-md cursor-pointer flex items-center justify-center"
              title="Inquire on WhatsApp"
              aria-label="WhatsApp Inquiry"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-[#3d2b1f] px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium flex items-center gap-2 border border-stone-200">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#d4af37]" /> {room.capacity}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Maximize className="w-3.5 h-3.5 text-[#d4af37]" /> {room.size}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1 gap-2">
              <h3 className="text-lg sm:text-xl font-serif font-bold text-[#3d2b1f] group-hover:text-[#d4af37] transition-colors">
                {room.name}
              </h3>
              <span className="text-xs text-[#d4af37] font-semibold flex items-center gap-1 shrink-0">
                <BedDouble className="w-3.5 h-3.5" /> {room.bed}
              </span>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
              {room.description}
            </p>

            {/* Features Pills */}
            <div className="pt-3 sm:pt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {room.features.slice(0, 4).map((feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-[#3d2b1f] text-[11px] sm:text-xs font-medium border border-stone-200"
                >
                  {getFeatureIcon(feature)}
                  {feature}
                </span>
              ))}
              {room.features.length > 4 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-stone-100 text-stone-500 text-[11px] sm:text-xs font-medium border border-stone-200">
                  +{room.features.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
            <div className="text-[11px] sm:text-xs text-stone-400">
              Approx. <span className="font-bold text-[#3d2b1f]">${room.priceUSD} USD</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onBookNow(room)}
                className="px-5 py-2.5 min-h-[40px] rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#d4af37] hover:text-[#3d2b1f] active:scale-95 transition-all duration-200 shadow-xs cursor-pointer flex items-center justify-center"
              >
                BOOK NOW
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Share Modal */}
      <SocialShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        data={{
          title: `${room.name} at ${HOTEL_INFO.name}`,
          text: `Check out the ${room.name} in Enugu! ₦${room.priceNaira.toLocaleString()}/night with ${room.bed}, free Wi-Fi, and plush amenities.`,
          url: `${window.location.origin}/rooms`,
          image: room.image,
        }}
      />
    </>
  );
};

