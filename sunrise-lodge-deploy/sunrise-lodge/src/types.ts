export interface Room {
  id: string;
  name: string;
  priceNaira: number;
  priceUSD: number;
  description: string;
  image: string;
  capacity: string;
  size: string;
  bed: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'reception' | 'rooms' | 'restaurant' | 'garden';
  image: string;
  description?: string;
}

export interface BookingDetails {
  roomId?: string;
  roomName?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface SocialPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  platform: 'instagram' | 'facebook' | 'tiktok' | 'twitter';
  image: string;
  caption: string;
  hashtags: string[];
  likesCount: number;
  commentsCount: number;
  location: string;
  date: string;
  roomId?: string;
}

export interface SocialShareData {
  title: string;
  text: string;
  url: string;
  image?: string;
}
