import React, { useState } from 'react';
import { ROOMS } from '../data/hotelData';
import { RoomCard } from '../components/RoomCard';
import { Room } from '../types';
import { Check, ShieldCheck, HelpCircle } from 'lucide-react';

interface RoomsPageProps {
  onOpenBooking: (room?: Room) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({ onOpenBooking }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredRooms = filter === 'all'
    ? ROOMS
    : ROOMS.filter(r => r.id.includes(filter));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Bento Card */}
      <section className="bg-white rounded-[32px] p-8 sm:p-12 shadow-md border border-stone-200 text-center space-y-3">
        <span className="text-xs text-[#d4af37] font-bold uppercase tracking-widest border border-[#d4af37] px-3 py-1 rounded-full">
          ACCOMMODATIONS & RATES
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#3d2b1f]">
          Our Guest Rooms & Suites
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto">
          Clean, stylish, and peaceful rooms designed for restful stays in Enugu. All bookings include breakfast and high-speed Wi-Fi.
        </p>
      </section>

      {/* Filter Tabs & Grid */}
      <section className="space-y-6">
        <div className="flex overflow-x-auto no-scrollbar pb-2 sm:pb-0 sm:flex-wrap items-center justify-start sm:justify-center gap-2 px-1">
          {[
            { id: 'all', label: 'ALL ROOMS' },
            { id: 'single', label: 'SINGLE ROOM' },
            { id: 'double', label: 'DOUBLE ROOM' },
            { id: 'deluxe', label: 'DELUXE SUITE' },
            { id: 'family', label: 'FAMILY SUITE' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                filter === tab.id
                  ? 'bg-[#3d2b1f] text-white shadow-md'
                  : 'bg-white text-[#3d2b1f] border border-stone-200 hover:bg-stone-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} onBookNow={onOpenBooking} />
          ))}
        </div>
      </section>

      {/* Standard Amenities Bento Card */}
      <section className="bg-white rounded-[32px] p-8 sm:p-10 shadow-md border border-stone-200 space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs text-[#d4af37] font-bold uppercase tracking-widest">STANDARD INCLUSIONS</span>
          <h3 className="text-2xl font-serif font-bold text-[#3d2b1f]">
            Included in All Rooms
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
          {[
            "Silent Air Conditioning",
            "Flat Screen TV",
            "High-Speed Wi-Fi",
            "Private Bathroom",
            "24/7 Power Backup",
            "Daily Housekeeping"
          ].map((item, index) => (
            <div
              key={index}
              className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2 flex flex-col items-center justify-center"
            >
              <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
              <span className="text-xs font-bold text-[#3d2b1f]">{item}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
