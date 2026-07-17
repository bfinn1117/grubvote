import { customAlphabet } from 'nanoid';
import { PRICE_LEVELS } from './constants';

const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const nanoid = customAlphabet(alphabet, 8);

/**
 * Generate a short 8-character alphanumeric code for sharing meal links.
 */
export function generateCode(): string {
  return nanoid();
}

/**
 * Format a price range (min/max 1-4) as a display string.
 * e.g. (1, 3) → "$ - $$$"
 * e.g. (2, 2) → "$$"
 */
export function formatPriceRange(min: number, max: number): string {
  const minLevel = PRICE_LEVELS.find((p) => p.value === min);
  const maxLevel = PRICE_LEVELS.find((p) => p.value === max);

  if (!minLevel || !maxLevel) return '$';

  if (min === max) return minLevel.label;
  return `${minLevel.label} - ${maxLevel.label}`;
}

/**
 * Construct a Google Maps search URL for a cuisine type in a given area.
 */
export function getGoogleMapsUrl(cuisine: string, area: string): string {
  const query = encodeURIComponent(`${cuisine} restaurants ${area}`);
  return `https://www.google.com/maps/search/${query}`;
}
