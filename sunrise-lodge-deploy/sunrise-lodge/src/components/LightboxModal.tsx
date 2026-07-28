import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxModalProps {
  isOpen: boolean;
  item: GalleryItem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  item,
  onClose,
  onNext,
  onPrev,
}) => {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 sm:p-3 rounded-full bg-black/50 text-white hover:bg-black/70 border border-white/20 transition-colors cursor-pointer z-20"
        aria-label="Close lightbox"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Prev / Next buttons */}
      {onPrev && (
        <button
          onClick={onPrev}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 text-white hover:bg-black/70 border border-white/20 transition-colors cursor-pointer z-20"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {onNext && (
        <button
          onClick={onNext}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 text-white hover:bg-black/70 border border-white/20 transition-colors cursor-pointer z-20"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Content Container */}
      <div className="max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center space-y-4 px-2">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl max-h-[75vh]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[75vh] object-contain rounded-2xl"
          />
        </div>

        <div className="text-center text-white space-y-1 max-w-xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37] text-[#2C1810] text-xs font-bold uppercase tracking-wider">
            {item.category}
          </span>
          <h3 className="text-xl font-serif font-semibold">{item.title}</h3>
          {item.description && (
            <p className="text-sm text-gray-300">{item.description}</p>
          )}
        </div>
      </div>

    </div>
  );
};
