export type MenuCategory = 'All' | 'Espresso Classics' | 'Signature & Sweet' | 'Iced Craft';

export interface MenuItem {
  id: string;
  name: string;
  shortDescription: string;
  story: string;
  priceInr: number;
  category: Exclude<MenuCategory, 'All'>;
  temperature: 'Hot' | 'Iced' | 'Hot / Iced';
  roastLevel: number; // 1 to 5
  tastingNotes: string[];
  origin: string;
  sizeMl: number;
  badge?: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  favoriteDrink: string;
  visitContext: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  spanClass?: string;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  iconName: 'bean' | 'flame' | 'armchair';
}

export interface ExperienceStep {
  step: string;
  title: string;
  description: string;
  metric: string;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
}

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
