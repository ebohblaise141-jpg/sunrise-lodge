import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { Shield, Sparkles, Heart, Award, MapPin, CheckCircle2 } from 'lucide-react';
import { Room } from '../types';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Bento Card */}
      <section className="bg-white rounded-[32px] p-8 sm:p-12 shadow-md border border-stone-200 text-center space-y-3">
        <span className="text-xs text-[#d4af37] font-bold uppercase tracking-widest border border-[#d4af37] px-3 py-1 rounded-full">
          ABOUT SUNRISE LODGE
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#3d2b1f]">
          Discover Our Story & Values
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto">
          A boutique hotel blending serene comfort, security, and authentic Enugu hospitality.
        </p>
      </section>

      {/* History & Image Bento Grid */}
      <section className="grid grid-cols-12 gap-5">
        
        <div className="col-span-12 lg:col-span-7 bg-white rounded-[32px] p-5 sm:p-8 md:p-10 shadow-md border border-stone-200 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-[#3d2b1f] bg-stone-100 px-3 py-1 rounded-full uppercase tracking-wider">
              ESTABLISHED IN ENUGU
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3d2b1f]">
              Our Rich Heritage
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {HOTEL_INFO.history}
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              We believe every guest deserves a peaceful sanctuary. Whether you are returning from business or exploring Enugu's picturesque hills, Sunrise Lodge welcomes you with open arms and personalized care.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-100 grid grid-cols-2 gap-4">
            <div className="border-l-2 border-[#d4af37] pl-3">
              <span className="text-xl font-bold font-serif text-[#3d2b1f]">100%</span>
              <p className="text-[10px] text-stone-400 uppercase font-bold">Satisfaction Guarantee</p>
            </div>
            <div className="border-l-2 border-[#d4af37] pl-3">
              <span className="text-xl font-bold font-serif text-[#3d2b1f]">24/7</span>
              <p className="text-[10px] text-stone-400 uppercase font-bold">Security & Reception</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 bg-stone-100 rounded-[32px] overflow-hidden shadow-md h-80 lg:h-auto min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1000"
            alt="Sunrise Lodge Reception"
            className="w-full h-full object-cover"
          />
        </div>

      </section>

      {/* Core Mission Bento Card (Dark Accent) */}
      <section className="bg-[#3d2b1f] text-white rounded-[32px] p-8 sm:p-12 shadow-md space-y-4 text-center relative overflow-hidden">
        <div className="w-12 h-12 rounded-2xl bg-[#d4af37] text-[#3d2b1f] mx-auto flex items-center justify-center shadow-md">
          <Heart className="w-6 h-6" />
        </div>
        <span className="text-[10px] font-bold text-[#d4af37] border border-[#d4af37] px-3 py-1 rounded-full uppercase tracking-widest inline-block">
          OUR MISSION
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif text-[#d4af37]">
          Warmth, Security & Serenity
        </h2>
        <p className="text-sm sm:text-base opacity-90 max-w-2xl mx-auto italic font-serif leading-relaxed">
          "{HOTEL_INFO.mission}"
        </p>
      </section>

      {/* Why Choose Us Bento Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-2xl font-serif font-bold text-[#3d2b1f]">
            Why Choose Us
          </h2>
          <span className="text-xs font-bold uppercase text-[#d4af37] tracking-wider">
            EXCELLENCE IN SERVICE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HOTEL_INFO.whyChooseUs.map((reason, idx) => (
            <div
              key={idx}
              className="bg-white p-5 sm:p-8 rounded-[32px] border border-stone-200 shadow-md flex items-start gap-4 sm:gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#3d2b1f] text-[#d4af37] flex items-center justify-center shrink-0 font-serif font-bold text-lg shadow-xs">
                0{idx + 1}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-serif font-bold text-[#3d2b1f]">
                  {reason.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bento Card */}
      <section className="bg-white rounded-[32px] p-8 sm:p-10 shadow-md border border-stone-200 text-center space-y-4">
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#3d2b1f]">
          Ready to Experience Sunrise Lodge?
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Book your room online today or call our front desk for custom reservations.
        </p>
        <button
          onClick={onOpenBooking}
          className="px-8 py-3.5 rounded-full bg-[#3d2b1f] text-white font-bold text-xs hover:bg-[#d4af37] hover:text-[#3d2b1f] transition-all cursor-pointer shadow-md"
        >
          BOOK YOUR STAY NOW
        </button>
      </section>

    </div>
  );
};
