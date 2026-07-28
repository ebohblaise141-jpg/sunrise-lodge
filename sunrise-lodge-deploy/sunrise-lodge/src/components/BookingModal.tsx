import React, { useState, useEffect } from 'react';
import { X, Calendar, CheckCircle2, User, Mail, Phone, BedDouble, Sparkles, Clock, Users, ArrowRight } from 'lucide-react';
import { Room } from '../types';
import { ROOMS, HOTEL_INFO } from '../data/hotelData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: Room | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedRoom,
}) => {
  const [roomId, setRoomId] = useState<string>(ROOMS[0].id);
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<number>(1);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmationCode, setConfirmationCode] = useState<string>('');

  // Helper date formatters
  const formatDateStr = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const getTomorrowStr = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return formatDateStr(today);
  };

  const getDayAfterStr = (baseStr: string) => {
    if (!baseStr) return getTomorrowStr();
    const base = new Date(baseStr);
    base.setDate(base.getDate() + 1);
    return formatDateStr(base);
  };

  useEffect(() => {
    if (selectedRoom) {
      setRoomId(selectedRoom.id);
    }
  }, [selectedRoom]);

  // Reset/Set default dates on open
  useEffect(() => {
    if (isOpen) {
      const tomorrow = getTomorrowStr();
      const dayAfter = getDayAfterStr(tomorrow);
      setCheckIn(tomorrow);
      setCheckOut(dayAfter);
      setIsSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  // Calculate duration of stay in nights
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const durationNights = calculateNights();
  const totalPriceNaira = currentRoom.priceNaira * durationNights;
  const totalPriceUSD = currentRoom.priceUSD * durationNights;

  // Handle Check-in date change & validate check-out
  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newIn = e.target.value;
    setCheckIn(newIn);
    
    // Automatically adjust checkout if checkout is on or before new check-in
    const minCheckout = getDayAfterStr(newIn);
    if (!checkOut || checkOut <= newIn) {
      setCheckOut(minCheckout);
    }
  };

  // Min checkout date constraint
  const minCheckOutDate = checkIn ? getDayAfterStr(checkIn) : getTomorrowStr();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = 'SRL-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmationCode(randomCode);
    setIsSubmitted(true);
  };

  const formatNiceDate = (dateStr: string) => {
    if (!dateStr) return 'Not selected';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl sm:rounded-[32px] shadow-2xl border border-stone-200 overflow-hidden my-auto sm:my-6 max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-[#3d2b1f] text-white px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider mb-0.5 sm:mb-1">
              <Sparkles className="w-3 h-3" /> RESERVATION DESK
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-white">
              {isSubmitted ? 'Booking Confirmed' : 'Book Your Stay'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {isSubmitted ? (
            /* Confirmation View */
            <div className="p-5 sm:p-8 text-center space-y-5 sm:space-y-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-stone-100 text-[#d4af37] mx-auto flex items-center justify-center border border-[#d4af37] shadow-xs">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3d2b1f]">
                  Reservation Confirmed, {fullName}!
                </h3>
                <p className="text-xs text-stone-600 mt-2 max-w-md mx-auto leading-relaxed">
                  We have received your booking request for <span className="font-bold text-[#3d2b1f]">{currentRoom.name}</span>. Our reception team will reach out via email or phone to confirm your arrival details.
                </p>
              </div>

              {/* Final Booking Summary Card */}
              <div className="bg-stone-50 rounded-2xl sm:rounded-[24px] p-4 sm:p-6 border border-stone-200 text-left max-w-lg mx-auto space-y-4">
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Confirmation Code</span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#3d2b1f] bg-[#d4af37]/20 px-2.5 sm:px-3 py-1 rounded-full border border-[#d4af37]/40">
                    {confirmationCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Guest Name</span>
                    <p className="font-bold text-[#3d2b1f] truncate">{fullName}</p>
                  </div>
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Room Type</span>
                    <p className="font-bold text-[#3d2b1f] truncate">{currentRoom.name}</p>
                  </div>
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Check-In Date</span>
                    <p className="font-bold text-[#3d2b1f]">{formatNiceDate(checkIn)}</p>
                  </div>
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Check-Out Date</span>
                    <p className="font-bold text-[#3d2b1f]">{formatNiceDate(checkOut)}</p>
                  </div>
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Duration of Stay</span>
                    <p className="font-bold text-[#d4af37]">{durationNights} {durationNights === 1 ? 'Night' : 'Nights'}</p>
                  </div>
                  <div>
                    <span className="text-stone-400 font-bold uppercase text-[10px] block">Number of Guests</span>
                    <p className="font-bold text-[#3d2b1f]">{guests} {guests === 1 ? 'Guest' : 'Guests'}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-stone-500">Total Estimated Cost</span>
                  <span className="text-sm sm:text-base font-bold text-[#3d2b1f]">₦{totalPriceNaira.toLocaleString()} <span className="text-[10px] sm:text-xs text-stone-400">(${totalPriceUSD} USD)</span></span>
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#3d2b1f] text-white font-bold text-xs hover:bg-[#5a4030] transition-colors cursor-pointer shadow-md"
                >
                  RETURN TO HOTEL HOME
                </button>
              </div>
            </div>
          ) : (
            /* Form View */
            <form onSubmit={handleSubmit} className="p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
              
              {/* Input Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                
                {/* Left Column: Form Controls */}
                <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                  
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chidi Nnamdi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+234 800 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Room Type & Number of Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Room Type *
                      </label>
                      <select
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      >
                        {ROOMS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} (₦{room.priceNaira.toLocaleString()})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Number of Guests *
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      >
                        <option value={1}>1 Guest</option>
                        <option value={2}>2 Guests</option>
                        <option value={3}>3 Guests</option>
                        <option value={4}>4 Guests</option>
                      </select>
                    </div>
                  </div>

                  {/* Check-in & Check-out Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Check-In Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={handleCheckInChange}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                        Check-Out Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={checkOut}
                        min={minCheckOutDate}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-bold text-[#3d2b1f] uppercase tracking-wider mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Late check-in, extra towels, quiet room preference..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full px-4 py-3 sm:py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-base sm:text-xs font-semibold text-[#3d2b1f] focus:bg-white focus:ring-2 focus:ring-[#d4af37] focus:outline-none transition-all"
                    />
                  </div>

                </div>

                {/* Right Column: Live Booking Summary Card */}
                <div className="lg:col-span-5 bg-stone-50 p-4 sm:p-6 rounded-2xl sm:rounded-[28px] border border-stone-200 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                      <h3 className="font-serif font-bold text-[#3d2b1f] text-sm sm:text-base">Booking Summary</h3>
                      <span className="text-[10px] font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-0.5 rounded-full border border-[#d4af37]/30 uppercase">
                        PREVIEW
                      </span>
                    </div>

                    {/* Room Thumbnail */}
                    <div className="flex items-center gap-3 bg-white p-2.5 sm:p-3 rounded-2xl border border-stone-200">
                      <img
                        src={currentRoom.image}
                        alt={currentRoom.name}
                        className="w-14 h-12 sm:w-16 sm:h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif font-bold text-xs text-[#3d2b1f] truncate">{currentRoom.name}</h4>
                        <p className="text-[10px] text-stone-500">₦{currentRoom.priceNaira.toLocaleString()} / night</p>
                      </div>
                    </div>

                    {/* Explicit Field Breakdown Table */}
                    <div className="space-y-2 text-xs pt-1">
                      <div className="flex justify-between items-center py-1 border-b border-stone-200/60">
                        <span className="text-stone-400 font-bold uppercase text-[10px]">Guest Name</span>
                        <span className="font-bold text-[#3d2b1f] truncate max-w-[140px] sm:max-w-[160px]">{fullName || 'Not specified'}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-stone-200/60">
                        <span className="text-stone-400 font-bold uppercase text-[10px]">Room Type</span>
                        <span className="font-bold text-[#3d2b1f] truncate max-w-[140px] sm:max-w-[160px]">{currentRoom.name}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-stone-200/60">
                        <span className="text-stone-400 font-bold uppercase text-[10px]">Guests</span>
                        <span className="font-bold text-[#3d2b1f]">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-stone-200/60">
                        <span className="text-stone-400 font-bold uppercase text-[10px]">Check-In</span>
                        <span className="font-bold text-[#3d2b1f]">{formatNiceDate(checkIn)}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-stone-200/60">
                        <span className="text-stone-400 font-bold uppercase text-[10px]">Check-Out</span>
                        <span className="font-bold text-[#3d2b1f]">{formatNiceDate(checkOut)}</span>
                      </div>

                      {/* Duration of Stay highlight */}
                      <div className="flex justify-between items-center py-2 px-3 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 my-2">
                        <span className="text-[#3d2b1f] font-bold uppercase text-[10px] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#d4af37]" /> Duration of Stay
                        </span>
                        <span className="font-extrabold text-[#3d2b1f] text-xs sm:text-sm">
                          {durationNights} {durationNights === 1 ? 'Night' : 'Nights'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Total Cost & Action */}
                  <div className="pt-3 border-t border-stone-200 space-y-3">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-stone-500">Estimated Total</span>
                      <div className="text-right">
                        <span className="text-base sm:text-lg font-bold text-[#3d2b1f] block">
                          ₦{totalPriceNaira.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-stone-400">Approx. ${totalPriceUSD} USD</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#d4af37] hover:text-[#3d2b1f] transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                    >
                      BOOK NOW <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

