import React, { useState } from 'react';
import { X, Check, Copy, Share2, MessageCircle, Send, Globe, Sparkles } from 'lucide-react';
import { SocialShareData } from '../types';
import { SOCIAL_LINKS } from '../data/hotelData';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: SocialShareData;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({ isOpen, onClose, data }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = data.url || window.location.href;
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedText = encodeURIComponent(`${data.title}: ${data.text}`);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.title,
          text: data.text,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Native share error or user cancelled', err);
      }
    } else {
      handleCopy();
    }
  };

  const shareOptions = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      bg: 'bg-emerald-600 hover:bg-emerald-700',
      text: 'text-white',
      url: `https://wa.me/?text=${encodeURIComponent(`${data.title}\n${data.text}\n${currentUrl}`)}`,
      description: 'Send to friends & family'
    },
    {
      name: 'Facebook',
      icon: Globe,
      bg: 'bg-blue-600 hover:bg-blue-700',
      text: 'text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      description: 'Share on Facebook timeline'
    },
    {
      name: 'Twitter / X',
      icon: Send,
      bg: 'bg-stone-900 hover:bg-black',
      text: 'text-white',
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      description: 'Post a tweet'
    },
    {
      name: 'Telegram',
      icon: Send,
      bg: 'bg-sky-500 hover:bg-sky-600',
      text: 'text-white',
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      description: 'Send in Telegram chat'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3d2b1f] text-white p-5 sm:p-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3" /> SOCIAL SHARE
            </div>
            <h3 className="text-lg font-serif font-bold text-white">
              Share With Your Network
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Item Preview Card */}
          <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200">
            {data.image && (
              <img
                src={data.image}
                alt={data.title}
                className="w-14 h-14 rounded-xl object-cover shrink-0"
              />
            )}
            <div className="min-w-0 flex-1">
              <h4 className="font-serif font-bold text-xs sm:text-sm text-[#3d2b1f] truncate">
                {data.title}
              </h4>
              <p className="text-[11px] text-stone-500 line-clamp-2 leading-tight mt-0.5">
                {data.text}
              </p>
            </div>
          </div>

          {/* Social Platforms Grid */}
          <div className="grid grid-cols-2 gap-3">
            {shareOptions.map((option) => {
              const Icon = option.icon;
              return (
                <a
                  key={option.name}
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 p-3 rounded-2xl ${option.bg} ${option.text} transition-all duration-200 shadow-xs active:scale-95`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">{option.name}</div>
                    <div className="text-[10px] opacity-80 truncate">{option.description}</div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Copy Link Section */}
          <div className="pt-2 border-t border-stone-100 space-y-2">
            <label className="block text-[11px] font-bold text-[#3d2b1f] uppercase tracking-wider">
              Or Copy Direct Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="flex-1 px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600 truncate focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  copied
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#3d2b1f] text-white hover:bg-[#5a4030]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct WhatsApp Concierge CTA */}
          <div className="p-3.5 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-between text-xs text-[#3d2b1f]">
            <div className="flex items-center gap-2 font-semibold">
              <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Need help booking on WhatsApp?</span>
            </div>
            <a
              href={SOCIAL_LINKS.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-emerald-800 hover:underline shrink-0"
            >
              Chat Now
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
