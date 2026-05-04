import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultState = {
  hero: {
    headline: "Where Every Vow Becomes Eternal",
    subheading: "A sanctuary of grandeur for your most sacred celebration",
    button1Label: "Explore Packages",
    button1Link: "#packages",
    button2Label: "View Venues",
    button2Link: "#venues",
    backgroundImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
  },
  about: {
    heading: "25+ Years of Excellence",
    paragraph1: "Welcome to Rama Celebration Wedding Hall & Resort, Pune's most prestigious destination for unforgettable celebrations. Nestled in the heart of Maharashtra, our resort blends traditional Indian grandeur with modern luxury.",
    paragraph2: "We believe every wedding is a sacred journey. Our dedicated team ensures that your special day is crafted with meticulous attention to detail, creating memories that last a lifetime.",
    stats: [
      { label: "Happy Couples", number: "5000+" },
      { label: "Unique Venues", number: "12" },
      { label: "Guest Capacity", number: "3000" },
      { label: "Resort", number: "5★" }
    ],
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  venues: [
    { id: 1, name: "Grand Rama Ballroom", capacity: "2000", description: "Our majestic pillarless ballroom featuring crystal chandeliers and pure gold leaf detailing.", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Nakshatra Garden", capacity: "800", description: "Lush outdoor garden under the stars, perfect for grand evening receptions and sangeet.", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Prem Nivas Suite", capacity: "300", description: "An intimate, air-conditioned hall for close family gatherings and haldi ceremonies.", image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Akash Rooftop Terrace", capacity: "400", description: "Panoramic views of the Pune skyline, ideal for cocktail parties and evening events.", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 5, name: "Jaldhara Poolside Arena", capacity: "500", description: "Breathtaking poolside venue with modern lighting and cabana seating.", image: "https://images.unsplash.com/photo-1543168256-418811576931?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 6, name: "Vivah Mandap Courtyard", capacity: "600", description: "A traditional open-air courtyard designed specifically for the sacred pheras.", image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
  ],
  services: [
    { id: 1, name: "Catering & Cuisine", icon: "Utensils", description: "Exquisite multi-cuisine menus curated by master chefs." },
    { id: 2, name: "Floral & Décor", icon: "Flower2", description: "Bespoke decorations using premium exotic flowers." },
    { id: 3, name: "Photo & Video", icon: "Camera", description: "Capturing your timeless moments with cinematic grace." },
    { id: 4, name: "Entertainment", icon: "Music", description: "Live bands, DJs, and celebrity performances." },
    { id: 5, name: "Guest Accommodation", icon: "Bed", description: "Luxurious suites and rooms for your esteemed guests." },
    { id: 6, name: "Valet & Transport", icon: "Car", description: "Seamless parking and luxury transport services." },
    { id: 7, name: "Bridal Salon", icon: "Scissors", description: "In-house premium styling and makeup studio." },
    { id: 8, name: "Event Planning", icon: "ClipboardList", description: "End-to-end dedicated wedding coordination." }
  ],
  gallery: [
    { id: 1, url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", caption: "Grand Ballroom Setup", span: true },
    { id: 2, url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", caption: "Floral Mandap", span: false },
    { id: 3, url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", caption: "Garden Ceremony", span: false },
    { id: 4, url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", caption: "Bridal Portraits", span: false },
    { id: 5, url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", caption: "Sangeet Night", span: false },
    { id: 6, url: "https://images.unsplash.com/photo-1543168256-418811576931?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", caption: "Reception Banquet", span: false }
  ],
  packages: [
    {
      id: 1,
      name: "Silver Blessing",
      price: "3.5L",
      priceUnit: "₹",
      guests: "500 guests",
      features: ["Basic Decor", "Pure Veg Catering", "Standard DJ", "10 AC Rooms"],
      isPopular: false,
      buttonLabel: "Enquire Now"
    },
    {
      id: 2,
      name: "Gold Shaadi",
      price: "7.5L",
      priceUnit: "₹",
      guests: "1500 guests",
      features: ["Premium Decor", "Multi-Cuisine", "Photography Included", "25 Luxury Suites"],
      isPopular: true,
      buttonLabel: "Enquire Now"
    },
    {
      id: 3,
      name: "Royal Vivah",
      price: "15L+",
      priceUnit: "₹",
      guests: "3000 guests",
      features: ["Full Resort Access", "Celebrity Entertainment", "Dedicated Planner", "Complete Resort Buyout"],
      isPopular: false,
      buttonLabel: "Enquire Now"
    }
  ],
  testimonials: [
    { id: 1, name: "Priya & Arjun Sharma", event: "Wedding Reception, Dec 2024", review: "The Grand Ballroom was a dream. Our guests couldn't stop praising the food and decor. The team made our day truly magical!" },
    { id: 2, name: "Meera & Karthik Iyer", event: "Garden Wedding, Feb 2025", review: "Nakshatra Garden provided the perfect ambiance for our outdoor pheras. The hospitality was unmatched." },
    { id: 3, name: "Ananya & Vikram Patel", event: "5-Day Royal Affair, Mar 2025", review: "We booked the Royal Vivah package and the resort delivered beyond our expectations. A truly royal experience." }
  ],
  contact: {
    headline: "Your Dream Wedding Begins Here",
    phone: "+91 98765 43210",
    email: "events@ramacelebration.com",
    address: "Rama Celebration Resort, Katraj-Kondhwa Road, Pune, Maharashtra 411048",
    whatsapp: "+919876543210",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04360431421!2d73.7805654!3d18.52461645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680123456789!5m2!1sen!2sin",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com"
  },
  footer: {
    tagline: "Crafting timeless memories for generations.",
    copyright: "© 2025 Rama Celebration. All rights reserved.",
    quickLinks: [
      { name: "About Us", link: "#about" },
      { name: "Our Venues", link: "#venues" },
      { name: "Services", link: "#services" },
      { name: "Gallery", link: "#gallery" }
    ],
    eventTypes: [
      { name: "Weddings", link: "#" },
      { name: "Receptions", link: "#" },
      { name: "Sangeet", link: "#" },
      { name: "Corporate Events", link: "#" }
    ],
    celebrations: [
      { name: "Anniversaries", link: "#" },
      { name: "Birthdays", link: "#" },
      { name: "Milestones", link: "#" },
      { name: "Private Parties", link: "#" }
    ]
  },
  branding: {
    logo: "Rama Celebration",
    primaryColor: "#C9A84C",
    bgColor: "#1A0F05"
  }
};

export const useStore = create(
  persist(
    (set) => ({
      data: defaultState,
      updateSection: (section, payload) => set((state) => ({
        data: {
          ...state.data,
          [section]: typeof payload === 'function' ? payload(state.data[section]) : payload
        }
      })),
      resetToDefault: () => set({ data: defaultState })
    }),
    {
      name: 'rama-celebration-storage',
    }
  )
);
