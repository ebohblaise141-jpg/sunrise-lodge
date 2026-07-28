import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Wifi, Headphones, ArrowRight, Star, ShieldCheck, MapPin, Sparkles, Check } from 'lucide-react';
import { HOTEL_INFO, ROOMS, HIGHLIGHTS, TESTIMONIALS } from '../data/hotelData';
import { RoomCard } from '../components/RoomCard';
import { SocialFeedSection } from '../components/SocialFeedSection';
import { Room } from '../types';

interface HomeProps {
  onOpenBooking: (room?: Room) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Primary Bento Hero Grid */}
      <section className="grid grid-cols-12 gap-5">
        
        {/* Main Hero Bento Card (Large) */}
        <div className="col-span-12 lg:col-span-7 bg-white rounded-[32px] overflow-hidden shadow-md border border-stone-200 flex flex-col min-h-[480px] relative group">
          <div className="h-64 sm:h-72 bg-stone-200 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200"
              alt="Sunrise Lodge Exterior"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            <div className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#3d2b1f] text-xs font-bold uppercase tracking-wider border border-white/40">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" /> Boutique Hotel • Enugu
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h1 className="text-3xl sm:text-5xl font-serif italic mb-2 drop-shadow-md">
                Welcome Home
              </h1>
              <p className="text-sm sm:text-base text-stone-200 font-light">
                Discover the heart of Enugu luxury and serene comfort.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-xl sm:text-3xl font-serif text-[#3d2b1f] mb-3">
                Where tranquility meets modern comfort.
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                Experience unparalleled hospitality at {HOTEL_INFO.name}, situated in a peaceful, secure neighborhood at 12 Palm Avenue. Your personal sanctuary awaits.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-3 gap-2 text-center sm:text-left sm:flex sm:items-center sm:gap-6">
                <div>
                  <div className="text-[#d4af37] text-base sm:text-xl font-bold font-serif">4.9 / 5</div>
                  <div className="text-[9px] sm:text-[10px] text-stone-400 uppercase font-bold tracking-wider">Guest Rating</div>
                </div>
                <div className="border-x border-stone-200 px-2 sm:px-6">
                  <div className="text-[#d4af37] text-base sm:text-xl font-bold font-serif">24/7</div>
                  <div className="text-[9px] sm:text-[10px] text-stone-400 uppercase font-bold tracking-wider">Reception</div>
                </div>
                <div>
                  <div className="text-[#d4af37] text-base sm:text-xl font-bold font-serif">FREE</div>
                  <div className="text-[9px] sm:text-[10px] text-stone-400 uppercase font-bold tracking-wider">Wi-Fi</div>
                </div>
              </div>

              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto px-6 py-3 bg-[#3d2b1f] text-white text-xs font-bold rounded-full hover:bg-[#5a4030] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                BOOK YOUR STAY <ArrowRight className="w-4 h-4 text-[#d4af37]" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Right Bento Column */}
        <div className="col-span-12 lg:col-span-5 grid grid-cols-1 gap-5">
          
          {/* Mission Bento Card (Dark Accent) */}
          <div className="bg-[#3d2b1f] rounded-[32px] p-8 text-white shadow-md flex flex-col justify-between relative overflow-hidden min-h-[220px]">
            <div className="space-y-3 z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#d4af37] border border-[#d4af37] px-3 py-1 rounded-full uppercase tracking-widest">
                  OUR MISSION
                </span>
                <span className="text-[10px] tracking-widest uppercase opacity-60 font-bold">EST. ENUGU</span>
              </div>
              <h3 className="font-serif text-2xl text-[#d4af37]">
                A Peaceful Haven in the Coal City
              </h3>
              <p className="text-xs leading-relaxed opacity-85">
                To provide a warm, secure, and tasteful home away from home for travelers seeking rest, fine local cuisine, and quiet refinement.
              </p>
            </div>
            
            <div className="pt-4 flex items-center justify-between z-10">
              <div className="text-xs text-stone-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span>12 Palm Avenue, Enugu</span>
              </div>
              <Link
                to="/about"
                className="text-xs font-bold text-[#d4af37] hover:underline flex items-center gap-1"
              >
                Learn More →
              </Link>
            </div>
          </div>

          {/* Quick Featured Room Bento Preview */}
          <div className="bg-white rounded-[32px] p-6 shadow-md border border-stone-200 flex flex-col justify-between min-h-[240px]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-xl text-[#3d2b1f] font-bold">Featured Suite</h3>
              <span className="text-[10px] font-bold text-[#d4af37] border border-[#d4af37] px-2.5 py-0.5 rounded-full uppercase">
                DELUXE SUITE
              </span>
            </div>

            <div className="flex gap-4 items-center bg-stone-50 p-3.5 rounded-2xl border border-stone-100">
              <img
                src={ROOMS[2].image}
                alt={ROOMS[2].name}
                className="w-24 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#3d2b1f] font-serif">{ROOMS[2].name}</h4>
                <p className="text-xs text-stone-500 line-clamp-1">{ROOMS[2].description}</p>
                <div className="text-xs font-bold text-[#d4af37]">
                  ₦{ROOMS[2].priceNaira.toLocaleString()} <span className="text-[10px] font-normal text-stone-400">/ night</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
              <span className="text-xs text-stone-500">Includes King Bed & Balcony</span>
              <button
                onClick={() => onOpenBooking(ROOMS[2])}
                className="px-4 py-2 bg-[#3d2b1f] text-white text-xs font-bold rounded-full hover:bg-[#d4af37] hover:text-[#3d2b1f] transition-colors"
              >
                BOOK THIS ROOM
              </button>
            </div>
          </div>

        </div>

      </section>

      {/* Highlights Bento Section (3 Equal Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-2xl font-serif font-bold text-[#3d2b1f]">
            Signature Highlights
          </h2>
          <span className="text-xs font-bold uppercase text-[#d4af37] tracking-wider">
            Why Choose Us
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Bento Card 1 */}
          <div className="bg-white rounded-[32px] p-8 shadow-md border border-stone-200 flex flex-col justify-between space-y-4 hover:border-[#d4af37] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#3d2b1f] text-[#d4af37] flex items-center justify-center shadow-xs">
              <BedDouble className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#3d2b1f] mb-2">
                Comfortable Rooms
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Enjoy orthopaedic mattresses, soundproofed spaces, quiet climate control, and plush linens for deep sleep.
              </p>
            </div>
            <div className="text-[10px] font-bold text-[#d4af37] uppercase tracking-widest pt-2 border-t border-stone-100">
              PREMIUM BEDDING
            </div>
          </div>

          {/* Bento Card 2 */}
          <div className="bg-white rounded-[32px] p-8 shadow-md border border-stone-200 flex flex-col justify-between space-y-4 hover:border-[#d4af37] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#3d2b1f] text-[#d4af37] flex items-center justify-center shadow-xs">
              <Wifi className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#3d2b1f] mb-2">
                Free High-Speed Wi-Fi
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Stay seamlessly connected across all rooms, garden terraces, and restaurant premises with fiber internet.
              </p>
            </div>
            <div className="text-[10px] font-bold text-[#d4af37] uppercase tracking-widest pt-2 border-t border-stone-100">
              UNLIMITED ACCESS
            </div>
          </div>

          {/* Bento Card 3 */}
          <div className="bg-white rounded-[32px] p-8 shadow-md border border-stone-200 flex flex-col justify-between space-y-4 hover:border-[#d4af37] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#3d2b1f] text-[#d4af37] flex items-center justify-center shadow-xs">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#3d2b1f] mb-2">
                24/7 Concierge Service
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Our front desk and staff are available at any hour to ensure your security, dining, and travel needs are met.
              </p>
            </div>
            <div className="text-[10px] font-bold text-[#d4af37] uppercase tracking-widest pt-2 border-t border-stone-100">
              ALWAYS AT YOUR SERVICE
            </div>
          </div>

        </div>
      </section>

      {/* Bento Rooms Showcase */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-2">
          <div>
            <span className="text-xs text-[#d4af37] font-bold uppercase tracking-widest">
              Accommodations
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#3d2b1f] mt-1">
              Explore Our Guest Rooms
            </h2>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d2b1f] hover:text-[#d4af37] transition-colors bg-white px-4 py-2 rounded-full border border-stone-200 shadow-xs"
          >
            VIEW ALL 4 ROOM TYPES <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} onBookNow={onOpenBooking} />
          ))}
        </div>
      </section>

      {/* Bento Security & Amenities Banner */}
      <section className="bg-white rounded-[32px] p-8 sm:p-12 shadow-md border border-stone-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-block text-[10px] font-bold text-[#d4af37] border border-[#d4af37] px-3 py-1 rounded-full uppercase tracking-widest">
            SAFE & REFRESHING STAY
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3d2b1f]">
            Uncompromised Quality & Security
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            From uninterrupted 24/7 power supply and gated security to serene garden dining, Sunrise Lodge guarantees a completely stress-free experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3d2b1f] pt-2">
            {[
              "24/7 Power Backup Generator",
              "Gated Compound & Security",
              "In-House Garden Restaurant",
              "Ample Protected Parking",
              "Daily Maid Housekeeping",
              "Airport Taxi Assistance"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => onOpenBooking()}
              className="px-8 py-3.5 rounded-full bg-[#3d2b1f] text-white font-bold text-xs hover:bg-[#d4af37] hover:text-[#3d2b1f] transition-all cursor-pointer shadow-md"
            >
              RESERVE A ROOM TODAY
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 h-80 rounded-[28px] overflow-hidden shadow-md">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1000"
            alt="Courtyard Garden"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Social Feed Wall */}
      <SocialFeedSection onOpenBooking={(roomId) => {
        const room = ROOMS.find(r => r.id === roomId);
        onOpenBooking(room);
      }} />

      {/* Guest Reviews Bento Section */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs text-[#d4af37] font-bold uppercase tracking-widest">
            REVIEWS
          </span>
          <h2 className="text-3xl font-serif font-bold text-[#3d2b1f]">
            Guest Impressions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-[32px] border border-stone-200 shadow-md flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-[#d4af37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#d4af37]" />
                  ))}
                </div>
                <p className="text-xs text-stone-600 italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#3d2b1f]">
                    {item.author}
                  </h4>
                  <span className="text-[10px] text-stone-400 font-bold uppercase">{item.location}</span>
                </div>
                <span className="text-[10px] text-[#d4af37] border border-[#d4af37] px-2 py-0.5 rounded-full font-bold uppercase">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
