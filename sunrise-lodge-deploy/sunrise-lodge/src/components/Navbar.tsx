import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Menu, X, Calendar, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { HOTEL_INFO, SOCIAL_LINKS } from '../data/hotelData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'ROOMS', path: '/rooms' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#d4af37] flex items-center justify-center text-white group-hover:scale-105 transition-transform shadow-xs shrink-0">
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base md:text-lg font-serif font-bold tracking-tight text-[#3d2b1f] group-hover:text-[#d4af37] transition-colors leading-tight">
                {HOTEL_INFO.name.toUpperCase()}
              </span>
              <span className="text-[9px] sm:text-[10px] text-stone-400 font-bold uppercase tracking-widest leading-none mt-0.5">
                Enugu, Nigeria
              </span>
            </div>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav className="hidden md:flex items-center gap-3 md:gap-5 lg:gap-8 text-[11px] lg:text-xs font-bold tracking-wider">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-colors relative py-1 ${
                    active
                      ? 'text-[#d4af37]'
                      : 'text-[#3d2b1f] hover:text-[#d4af37]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#d4af37] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button on Desktop & Tablet */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-2.5 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] transition-all shadow-sm hover:shadow active:scale-95 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>BOOK NOW</span>
            </button>
          </div>

          {/* Mobile Actions Header Controls */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-3 py-1.5 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] active:scale-95 transition-all shadow-xs flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>BOOK</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-[#3d2b1f] hover:bg-stone-100 active:bg-stone-200 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#3d2b1f]" /> : <Menu className="w-6 h-6 text-[#3d2b1f]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 top-16 sm:top-20 bg-black/40 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 z-40 md:hidden bg-white/98 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between min-h-[48px] px-4 rounded-xl text-xs sm:text-sm font-bold tracking-wider transition-colors ${
                    active
                      ? 'bg-stone-100 text-[#d4af37] border-l-4 border-[#d4af37]'
                      : 'text-[#3d2b1f] hover:bg-stone-50'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-[#d4af37]" />}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-stone-100 space-y-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 min-h-[48px] py-3 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] active:scale-98 transition-all shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#d4af37]" />
              <span>RESERVE A ROOM</span>
            </button>

            <div className="flex items-center justify-between px-2 pt-1 text-[11px] text-stone-500 font-medium">
              <a 
                href={`tel:${HOTEL_INFO.phone}`} 
                className="flex items-center gap-1.5 hover:text-[#d4af37] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{HOTEL_INFO.phone}</span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={SOCIAL_LINKS.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full bg-pink-100 text-pink-800 hover:bg-pink-200 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

