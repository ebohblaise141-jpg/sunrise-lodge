import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, MapPin, Phone, Mail, Clock, ChevronRight, Instagram, MessageCircle, Send, Globe, Sparkles } from 'lucide-react';
import { HOTEL_INFO, SOCIAL_LINKS } from '../data/hotelData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F110A] text-[#EFE9DB] pt-16 pb-8 border-t border-[#3D2314]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3D2314]">
          
          {/* Column 1: Logo & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#3D2314] flex items-center justify-center text-[#D4AF37]">
                <Sun className="w-6 h-6" />
              </div>
              <span className="text-xl font-serif font-bold text-[#FDFBF7]">
                {HOTEL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[#A89F91] leading-relaxed whitespace-pre-line">
              Your Peaceful Sanctuary in Enugu{"\n\n"}Experience the perfect blend of comfort, elegance, and warm Nigerian hospitality. Relax in a serene environment designed to provide a memorable stay in the heart of Enugu.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#D4AF37]">
              <Clock className="w-4 h-4" />
              <span>{HOTEL_INFO.hours}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base font-serif font-semibold text-[#FDFBF7] tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Rooms', path: '/rooms' },
                { name: 'Photo Gallery', path: '/gallery' },
                { name: 'Contact & Map', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1.5 text-[#C4BBAE] hover:text-[#D4AF37] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-base font-serif font-semibold text-[#FDFBF7] tracking-wider uppercase">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-[#C4BBAE]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-[#D4AF37] transition-colors">
                  {HOTEL_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-[#D4AF37] transition-colors">
                  {HOTEL_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media & Channels */}
          <div className="space-y-4">
            <h3 className="text-base font-serif font-semibold text-[#FDFBF7] tracking-wider uppercase">
              Connect & Follow
            </h3>
            <p className="text-sm text-[#A89F91]">
              Stay updated with special lodging offers, guest stories, and events in Enugu.
            </p>
            
            {/* Social Icons Bar */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#2C1810] border border-[#3D2314] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1F110A] transition-all flex items-center justify-center cursor-pointer"
                title="Instagram @sunriselodgeenugu"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#2C1810] border border-[#3D2314] text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                title="WhatsApp Direct Inquiry"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#2C1810] border border-[#3D2314] text-blue-400 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                title="Facebook Page"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter X"
                className="w-9 h-9 rounded-full bg-[#2C1810] border border-[#3D2314] text-[#D4AF37] hover:bg-white hover:text-black transition-all flex items-center justify-center cursor-pointer"
                title="Twitter @sunriselodgeNG"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-[#2C1810] border border-[#3D2314] text-[#D4AF37] hover:bg-stone-200 hover:text-black transition-all flex items-center justify-center cursor-pointer"
                title="TikTok Videos"
              >
                <Sparkles className="w-4 h-4" />
              </a>
            </div>

            <div className="p-3 rounded-xl bg-[#2C1810]/60 border border-[#3D2314] text-xs text-[#D4AF37] flex items-center justify-between">
              <span>Tag us: <strong className="text-white">#SunriseLodgeEnugu</strong></span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C8275]">
          <p>© {new Date().getFullYear()} {HOTEL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <span>Clean & Modern Hospitality</span>
            <span>•</span>
            <span>Enugu, Nigeria</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

