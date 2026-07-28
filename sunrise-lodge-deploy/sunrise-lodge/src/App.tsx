import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { RoomsPage } from './pages/RoomsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { Room } from './types';
import { HOTEL_INFO, SOCIAL_LINKS } from './data/hotelData';
import { Calendar, Phone, MessageCircle } from 'lucide-react';

// Scroll to top helper component on page transition
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<Room | null>(null);

  const handleOpenBooking = (room?: Room) => {
    if (room) {
      setSelectedRoomForBooking(room);
    } else {
      setSelectedRoomForBooking(null);
    }
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setSelectedRoomForBooking(null);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#f5f5f0] text-[#3d2b1f] selection:bg-[#d4af37] selection:text-white relative">
        
        {/* Navigation Bar */}
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        {/* Main Content View */}
        <main className="flex-grow pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<Home onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<About onOpenBooking={handleOpenBooking} />} />
            <Route path="/rooms" element={<RoomsPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Home onOpenBooking={handleOpenBooking} />} />
          </Routes>
        </main>

        {/* Floating Mobile Quick Action Bar */}
        <div className="md:hidden fixed bottom-4 left-3 right-3 z-30 flex items-center gap-1.5 p-1.5 bg-[#3d2b1f]/95 backdrop-blur-md rounded-full shadow-2xl border border-[#d4af37]/30 text-white animate-in slide-in-from-bottom-4 duration-300">
          <a
            href={`tel:${HOTEL_INFO.phone}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-colors cursor-pointer border border-white/10 active:scale-95 shrink-0"
            aria-label="Call Reception"
          >
            <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Call</span>
          </a>
          <a
            href={SOCIAL_LINKS.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors cursor-pointer active:scale-95 shrink-0 shadow-xs"
            aria-label="WhatsApp Desk"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={() => handleOpenBooking()}
            className="flex-1.2 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#d4af37] hover:bg-[#c39f2f] text-[#3d2b1f] text-[11px] font-bold transition-colors cursor-pointer shadow-sm active:scale-95 shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#3d2b1f]" />
            <span>Book Stay</span>
          </button>
        </div>

        {/* Universal Footer */}
        <Footer />

        {/* Global Booking Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={handleCloseBooking}
          selectedRoom={selectedRoomForBooking}
        />

      </div>
    </Router>
  );
}

