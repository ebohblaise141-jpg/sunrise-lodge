import React, { useState } from 'react';
import { HOTEL_INFO, SOCIAL_LINKS } from '../data/hotelData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Building, MessageSquare, MessageCircle, Instagram } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Banner */}
      <section className="bg-[#2C1810] text-[#FDFBF7] py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest">
            Reach Out To Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">
            Contact & Directions
          </h1>
          <p className="text-base text-[#D1C7BD] max-w-xl mx-auto font-sans">
            We are always here to assist with room reservations, venue inquiries, or special travel arrangements in Enugu.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Details & Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F7F3E9] rounded-3xl p-5 sm:p-8 border border-[#EFE9DB] space-y-6 shadow-sm">
              <div>
                <h2 className="text-2xl font-serif font-bold text-[#2C1810]">
                  Get In Touch
                </h2>
                <p className="text-sm text-[#65544A] mt-1">
                  Our front desk team is available 24/7 to welcome you.
                </p>
              </div>

              <div className="space-y-5 text-sm">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2C1810] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#2C1810]">Hotel Location</h3>
                    <p className="text-[#65544A] leading-snug">{HOTEL_INFO.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2C1810] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#2C1810]">Phone Number</h3>
                    <a
                      href={`tel:${HOTEL_INFO.phone}`}
                      className="text-[#65544A] hover:text-[#D4AF37] transition-colors font-medium"
                    >
                      {HOTEL_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2C1810] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#2C1810]">Email Address</h3>
                    <a
                      href={`mailto:${HOTEL_INFO.email}`}
                      className="text-[#65544A] hover:text-[#D4AF37] transition-colors font-medium"
                    >
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2C1810] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#2C1810]">Business Hours</h3>
                    <p className="text-[#65544A] leading-snug">{HOTEL_INFO.hours}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct Social Concierge Card */}
            <div className="bg-emerald-900 text-white p-5 sm:p-6 rounded-3xl space-y-3 shadow-md">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-serif font-bold text-white">
                  WhatsApp & Social Direct Inquiry
                </h3>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Prefer messaging? Connect directly with our front desk team on WhatsApp or Instagram for instant room availability and booking assistance.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={SOCIAL_LINKS.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={SOCIAL_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all inline-flex items-center gap-1.5 border border-white/20"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-300" />
                  <span>Instagram DM</span>
                </a>
              </div>
            </div>

            {/* Quick Airport Transport Note */}
            <div className="bg-[#2C1810] text-[#FDFBF7] p-5 sm:p-6 rounded-2xl border border-[#3D2314] space-y-2">
              <h3 className="text-base font-serif font-bold text-[#D4AF37]">
                Airport & Transit Directions
              </h3>
              <p className="text-xs text-[#D1C7BD] leading-relaxed">
                Sunrise Lodge is conveniently located approximately 15 minutes away from Akanu Ibiam International Airport, Enugu. Taxi and shuttle transfers can be arranged upon request.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FDFBF7] rounded-3xl p-5 sm:p-8 border border-[#EFE9DB] shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F7F3E9] text-[#D4AF37] mx-auto flex items-center justify-center border-2 border-[#D4AF37]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#2C1810]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-[#65544A] max-w-md mx-auto">
                  Thank you for contacting Sunrise Lodge. Our reception team will review your message and reply via email or phone shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#2C1810] text-[#FDFBF7] text-sm font-semibold hover:bg-[#4A2E1B] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-[#2C1810]">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-[#65544A] mt-1">
                    Fill out the form below and we will respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C1810] uppercase mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amaechi Okonkwo"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F3E9] border border-[#EFE9DB] text-base sm:text-sm text-[#2C1810] focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C1810] uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F3E9] border border-[#EFE9DB] text-base sm:text-sm text-[#2C1810] focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C1810] uppercase mb-1">
                    Subject / Inquiry Type
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Room Inquiry, Group Reservation, Special Request"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F3E9] border border-[#EFE9DB] text-base sm:text-sm text-[#2C1810] focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C1810] uppercase mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we assist you?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F3E9] border border-[#EFE9DB] text-base sm:text-sm text-[#2C1810] focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#2C1810] text-[#FDFBF7] font-bold text-sm hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-200 shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-[#2C1810]">
            Our Map Location
          </h2>
          <span className="text-xs text-[#A38241] font-medium flex items-center gap-1">
            <MapPin className="w-4 h-4" /> Enugu, Nigeria
          </span>
        </div>

        <div className="rounded-3xl overflow-hidden border border-[#EFE9DB] shadow-md h-64 sm:h-96 bg-[#F7F3E9]">
          <iframe
            title="Sunrise Lodge Enugu Location Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://maps.google.com/maps?q=Enugu%2C%20Nigeria&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </section>

    </div>
  );
};
