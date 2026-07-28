import { Room, GalleryItem, SocialPost } from '../types';

export const HOTEL_INFO = {
  name: "Sunrise Lodge",
  slogan: "Your Peaceful Sanctuary in Enugu",
  address: "12 Palm Avenue, Enugu, Nigeria",
  phone: "+234 801 234 5678",
  whatsappPhone: "2348012345678",
  email: "info@sunriselodge.com",
  hours: "Reception: 24/7 | Check-in: 2:00 PM | Check-out: 11:00 AM",
  history: "Founded in the heart of Enugu, Sunrise Lodge began with a simple vision: to offer travelers and business professionals a serene, home-like retreat that combines warm Nigerian hospitality with understated contemporary luxury. Nestled amidst lush greenery, our lodge has grown into a cherished destination known for exceptional personal service and calm elegance.",
  mission: "Our mission is to deliver an unmatched sanctuary of comfort, tranquility, and authentic hospitality. Every detail—from our plush bedding to our locally sourced cuisine—is thoughtfully curated to ensure our guests leave recharged and refreshed.",
  whyChooseUs: [
    {
      title: "Prime & Peaceful Location",
      description: "Situated in a quiet, secure neighborhood on Palm Avenue, minutes away from Enugu city centers."
    },
    {
      title: "Genuine Hospitality",
      description: "Our attentive staff is committed to making your stay effortless, 24 hours a day."
    },
    {
      title: "Modern Comforts",
      description: "Equipped with high-speed Wi-Fi, 24/7 power backup, air conditioning, and premium security."
    },
    {
      title: "Culinary Delight",
      description: "Savor freshly prepared local and international dishes at our in-house garden restaurant."
    }
  ]
};

export const SOCIAL_LINKS = {
  instagram: {
    handle: "@sunriselodgeenugu",
    url: "https://instagram.com/sunriselodgeenugu",
    followers: "4.8K"
  },
  facebook: {
    handle: "SunriseLodgeEnugu",
    url: "https://facebook.com/sunriselodgeenugu",
    followers: "6.2K"
  },
  twitter: {
    handle: "@sunriselodgeNG",
    url: "https://x.com/sunriselodgeNG",
    followers: "2.1K"
  },
  whatsapp: {
    handle: "+234 801 234 5678",
    url: "https://wa.me/2348012345678?text=Hello%20Sunrise%20Lodge%20Enugu!%20I%20would%20like%20to%20inquire%20about%20a%20reservation.",
    number: "+234 801 234 5678"
  },
  tiktok: {
    handle: "@sunriselodge_enugu",
    url: "https://tiktok.com/@sunriselodge_enugu",
    followers: "8.5K"
  }
};

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "sp-1",
    authorName: "Chidi Nnamdi",
    authorHandle: "@chidi_nnamdi",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    platform: "instagram",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    caption: "Morning view from the Deluxe Suite balcony in Enugu! Best weekend getaway spot in Coal City ☀️🌿",
    hashtags: ["#SunriseLodgeEnugu", "#EnuguSanctuary", "#VisitEnugu", "#LuxuryStay"],
    likesCount: 342,
    commentsCount: 28,
    location: "Sunrise Lodge, Palm Avenue, Enugu",
    date: "2 days ago",
    roomId: "deluxe-room"
  },
  {
    id: "sp-2",
    authorName: "Grace Adebayo",
    authorHandle: "@grace_adebayo",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    platform: "instagram",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    caption: "Garden dining at its finest! The Nkwobi and fresh palm wine here are 10/10 🍷✨",
    hashtags: ["#EnuguEats", "#SunriseLodgeGarden", "#NigerianHospitality"],
    likesCount: 512,
    commentsCount: 45,
    location: "Garden Restaurant, Sunrise Lodge",
    date: "4 days ago"
  },
  {
    id: "sp-3",
    authorName: "Travels with David",
    authorHandle: "@travel_with_david",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    platform: "tiktok",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    caption: "Discovered this ultra peaceful oasis right in Enugu! Fast Wi-Fi + 24/7 power = remote worker paradise 💻🌴",
    hashtags: ["#RemoteWorkEnugu", "#SunriseLodgeEnugu", "#EnuguHotels"],
    likesCount: 890,
    commentsCount: 76,
    location: "Sunrise Lodge Courtyard",
    date: "1 week ago"
  },
  {
    id: "sp-4",
    authorName: "Amaechi & Family",
    authorHandle: "@amaechi_family",
    authorAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
    platform: "facebook",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800",
    caption: "Family vacation at Sunrise Lodge! So much space for the kids and super attentive staff.",
    hashtags: ["#FamilyStaycation", "#SunriseLodgeEnugu", "#CoalCityHospitality"],
    likesCount: 265,
    commentsCount: 19,
    location: "Family Suite, Sunrise Lodge",
    date: "2 weeks ago",
    roomId: "family-room"
  }
];

export const ROOMS: Room[] = [
  {
    id: "single-room",
    name: "Single Room",
    priceNaira: 25000,
    priceUSD: 35,
    description: "Cozy and efficiently designed for solo travelers or short business trips, offering a quiet workspace and plush single bed.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800",
    capacity: "1 Guest",
    size: "22 m²",
    bed: "1 Single Bed",
    features: ["Air Conditioning", "TV", "Wi-Fi", "Private Bathroom", "Work Desk", "Daily Housekeeping"]
  },
  {
    id: "double-room",
    name: "Double Room",
    priceNaira: 40000,
    priceUSD: 55,
    description: "Spacious and elegant room featuring a queen-sized bed, suitable for couples or business guests seeking extra relaxation.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    capacity: "2 Guests",
    size: "30 m²",
    bed: "1 Queen Bed",
    features: ["Air Conditioning", "TV", "Wi-Fi", "Private Bathroom", "Mini Refrigerator", "Coffee & Tea Maker"]
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    priceNaira: 65000,
    priceUSD: 90,
    description: "A premium suite experience featuring a king bed, private balcony with garden views, sitting area, and luxury bath amenities.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    capacity: "2 Guests",
    size: "42 m²",
    bed: "1 King Bed",
    features: ["Air Conditioning", "Smart TV", "Wi-Fi", "Luxury Bathroom", "Private Balcony", "Mini Bar", "Room Service"]
  },
  {
    id: "family-room",
    name: "Family Room",
    priceNaira: 95000,
    priceUSD: 130,
    description: "Generous layout with two king/double beds and a lounge area, designed to comfortably accommodate families or groups.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800",
    capacity: "4 Guests",
    size: "58 m²",
    bed: "2 Queen Beds",
    features: ["Air Conditioning", "Smart TV", "Wi-Fi", "2 Bathrooms", "Sofa & Lounge Area", "Mini Fridge", "Complimentary Breakfast"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "ext-1",
    title: "Sunrise Lodge Main Entrance",
    category: "exterior",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
    description: "Welcoming facade surrounded by palms and lush landscape."
  },
  {
    id: "rec-1",
    title: "Reception Lobby",
    category: "reception",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=1000",
    description: "24/7 front desk with warm lighting and attentive concierges."
  },
  {
    id: "room-1",
    title: "Deluxe Suite Sanctuary",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000",
    description: "Warm neutral tones and plush bedding for ultimate rest."
  },
  {
    id: "room-2",
    title: "Modern Bedroom Interior",
    category: "rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000",
    description: "Thoughtfully formatted guestroom with natural ambient light."
  },
  {
    id: "rest-1",
    title: "Garden Dining Terrace",
    category: "restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000",
    description: "Enjoy gourmet meals amidst open air and scenic greenery."
  },
  {
    id: "rest-2",
    title: "In-House Restaurant & Bar",
    category: "restaurant",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000",
    description: "Crafted cocktails and authentic traditional delicacies."
  },
  {
    id: "gard-1",
    title: "Courtyard Garden & Pool",
    category: "garden",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1000",
    description: "Tranquil outdoor relaxation area surrounded by tropical flora."
  },
  {
    id: "gard-2",
    title: "Evening Garden Pathway",
    category: "garden",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1000",
    description: "Illuminated evening lounge area ideal for night conversations."
  }
];

export const HIGHLIGHTS = [
  {
    iconName: "BedDouble",
    title: "Comfortable Rooms",
    description: "Premium orthopaedic mattresses, soft linens, and soundproofed walls for restful sleep."
  },
  {
    iconName: "Wifi",
    title: "Free Wi-Fi",
    description: "High-speed fiber internet coverage across all rooms, dining areas, and gardens."
  },
  {
    iconName: "Headphones",
    title: "24/7 Customer Service",
    description: "Dedicated staff ready to assist with check-ins, dining requests, and local recommendations anytime."
  }
];

export const TESTIMONIALS = [
  {
    quote: "Sunrise Lodge is a hidden gem in Enugu! Clean rooms, super peaceful environment, and the staff treated us like royalty.",
    author: "Chidi Nnamdi",
    location: "Lagos, Nigeria"
  },
  {
    quote: "The Deluxe Room exceeded my expectations. High-speed Wi-Fi made working effortless, and the garden restaurant food was top-notch.",
    author: "Grace Adebayo",
    location: "Abuja, Nigeria"
  },
  {
    quote: "Perfect place for a quiet getaway. Highly recommended if you value security, warm smiles, and unmatched comfort.",
    author: "David O.",
    location: "Enugu, Nigeria"
  }
];
