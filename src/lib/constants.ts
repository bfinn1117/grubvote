export interface CuisineOption {
  id: string;
  label: string;
  emoji: string;
}

export const CUISINES: CuisineOption[] = [
  { id: 'italian', label: 'Italian', emoji: '🍝' },
  { id: 'mexican', label: 'Mexican', emoji: '🌮' },
  { id: 'chinese', label: 'Chinese', emoji: '🥡' },
  { id: 'japanese', label: 'Japanese', emoji: '🍱' },
  { id: 'sushi', label: 'Sushi', emoji: '🍣' },
  { id: 'thai', label: 'Thai', emoji: '🍜' },
  { id: 'indian', label: 'Indian', emoji: '🍛' },
  { id: 'american', label: 'American', emoji: '🍔' },
  { id: 'mediterranean', label: 'Mediterranean', emoji: '🫒' },
  { id: 'korean', label: 'Korean', emoji: '🥘' },
  { id: 'vietnamese', label: 'Vietnamese', emoji: '🍲' },
  { id: 'french', label: 'French', emoji: '🥐' },
  { id: 'greek', label: 'Greek', emoji: '🥙' },
  { id: 'bbq', label: 'BBQ/Smokehouse', emoji: '🔥' },
  { id: 'seafood', label: 'Seafood', emoji: '🦞' },
  { id: 'pizza', label: 'Pizza', emoji: '🍕' },
  { id: 'burgers', label: 'Burgers', emoji: '🍔' },
  { id: 'brunch', label: 'Brunch/Breakfast', emoji: '🥞' },
  { id: 'steakhouse', label: 'Steakhouse', emoji: '🥩' },
  { id: 'tapas', label: 'Tapas/Small Plates', emoji: '🫕' },
];

export interface DietaryOption {
  id: string;
  label: string;
}

export const DIETARY_OPTIONS: DietaryOption[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten-Free' },
  { id: 'dairy-free', label: 'Dairy-Free' },
  { id: 'nut-allergy', label: 'Nut Allergy' },
  { id: 'halal', label: 'Halal' },
  { id: 'kosher', label: 'Kosher' },
  { id: 'no-restrictions', label: 'No Restrictions' },
];

export interface PriceLevel {
  value: number;
  label: string;
  description: string;
}

export const PRICE_LEVELS: PriceLevel[] = [
  { value: 1, label: '$', description: 'Under $15' },
  { value: 2, label: '$$', description: '$15-30' },
  { value: 3, label: '$$$', description: '$30-60' },
  { value: 4, label: '$$$$', description: '$60+' },
];
