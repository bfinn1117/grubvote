export interface Meal {
  id: string;
  short_code: string;
  name: string;
  date: string; // ISO date
  time: string; // e.g. "19:00"
  area: string; // city/neighborhood
  status: 'open' | 'closed';
  created_at: string;
}

export interface Participant {
  id: string;
  meal_id: string;
  name: string;
  cuisines: string[]; // selected cuisine types
  dietary: string[]; // dietary restrictions
  price_min: number; // 1-4
  price_max: number; // 1-4
  created_at: string;
}

export interface MatchResult {
  cuisine: string;
  score: number; // 0-100, how well it matches
  matchedBy: string[]; // who selected this
  missedBy: string[]; // who didn't
  priceRange: string;
  searchUrl: string; // Google Maps search URL
}
