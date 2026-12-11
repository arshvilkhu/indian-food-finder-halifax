export type City = "Halifax" | "Dartmouth";
export type Cuisine = "North Indian" | "South Indian" | "Mixed Indian";

export interface Restaurant {
  id: string;
  name: string;
  city: City;
  cuisine: Cuisine;
  vegetarianFriendly: boolean;
  description: string;
  specialties: string[];
  priceRange: string;
  ambience: string;
}

// Fictional sample data for an educational prototype. No real addresses or phone numbers.
export const restaurants: Restaurant[] = [
  { id: "saffron-harbour", name: "Saffron Harbour (Sample)", city: "Halifax", cuisine: "North Indian", vegetarianFriendly: true, description: "Tandoori dishes and creamy curries inspired by Punjabi home cooking.", specialties: ["Butter Chicken", "Paneer Tikka", "Garlic Naan"], priceRange: "$$", ambience: "Warm, family-friendly dining room" },
  { id: "spice-citadel", name: "Spice Citadel (Sample)", city: "Halifax", cuisine: "Mixed Indian", vegetarianFriendly: true, description: "A regional tour of India, from Goan curries to Bengali sweets.", specialties: ["Goan Fish Curry", "Chana Masala", "Rasgulla"], priceRange: "$$", ambience: "Modern and lively" },
  { id: "dosa-point", name: "Dosa Point (Sample)", city: "Halifax", cuisine: "South Indian", vegetarianFriendly: true, description: "Crispy dosas, fluffy idlis and tangy sambar made fresh daily.", specialties: ["Masala Dosa", "Idli Sambar", "Filter Coffee"], priceRange: "$", ambience: "Casual counter-service café" },
  { id: "royal-tandoor", name: "Royal Tandoor (Sample)", city: "Halifax", cuisine: "North Indian", vegetarianFriendly: false, description: "Clay-oven grills and rich Mughlai gravies for meat lovers.", specialties: ["Lamb Rogan Josh", "Tandoori Chicken", "Seekh Kebab"], priceRange: "$$$", ambience: "Elegant evening dining" },
  { id: "kerala-coast", name: "Kerala Coast Kitchen (Sample)", city: "Dartmouth", cuisine: "South Indian", vegetarianFriendly: false, description: "Coconut-rich seafood curries inspired by India's southwest coast.", specialties: ["Prawn Moilee", "Appam & Stew", "Malabar Parotta"], priceRange: "$$", ambience: "Relaxed and bright" },
  { id: "chai-and-chaat", name: "Chai & Chaat House (Sample)", city: "Dartmouth", cuisine: "Mixed Indian", vegetarianFriendly: true, description: "Street-food snacks, masala chai and quick, flavourful bites.", specialties: ["Pani Puri", "Samosa Chaat", "Masala Chai"], priceRange: "$", ambience: "Cozy snack bar" },
  { id: "punjab-lakeside", name: "Punjab Lakeside (Sample)", city: "Dartmouth", cuisine: "North Indian", vegetarianFriendly: true, description: "Hearty dals, sarson da saag and fresh rotis from the tandoor.", specialties: ["Dal Makhani", "Sarson da Saag", "Lassi"], priceRange: "$$", ambience: "Homestyle and welcoming" },
  { id: "chennai-express", name: "Chennai Express Grill (Sample)", city: "Dartmouth", cuisine: "South Indian", vegetarianFriendly: true, description: "Spicy Chettinad flavours, uttapam and hearty thali platters.", specialties: ["Chettinad Curry", "Onion Uttapam", "Veg Thali"], priceRange: "$$", ambience: "Quick and friendly" },
];
