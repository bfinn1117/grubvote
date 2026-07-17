import type { Participant, MatchResult } from './types';
import { CUISINES } from './constants';
import { formatPriceRange, getGoogleMapsUrl } from './utils';

/**
 * Cuisine categories that tend to be more compatible with specific dietary needs.
 * Higher modifier = better fit for that dietary restriction.
 */
const DIETARY_CUISINE_AFFINITY: Record<string, Record<string, number>> = {
  vegan: {
    indian: 15,
    thai: 10,
    mediterranean: 10,
    vietnamese: 5,
    japanese: 5,
    mexican: 5,
    steakhouse: -20,
    bbq: -20,
    burgers: -10,
    seafood: -15,
  },
  vegetarian: {
    indian: 15,
    italian: 10,
    mediterranean: 10,
    thai: 10,
    mexican: 5,
    pizza: 5,
    steakhouse: -15,
    bbq: -15,
    seafood: -10,
  },
  'gluten-free': {
    mexican: 5,
    thai: 5,
    japanese: 5,
    sushi: 10,
    indian: 5,
    mediterranean: 5,
    pizza: -15,
    italian: -5,
    brunch: -5,
  },
  'dairy-free': {
    thai: 10,
    japanese: 10,
    sushi: 10,
    chinese: 5,
    vietnamese: 10,
    korean: 5,
    italian: -10,
    french: -10,
    pizza: -10,
  },
  'nut-allergy': {
    thai: -15,
    indian: -10,
    chinese: -10,
    vietnamese: -5,
  },
  halal: {
    mediterranean: 10,
    indian: 10,
    turkish: 10,
    middle_eastern: 10,
  },
  kosher: {
    mediterranean: 5,
    italian: 5,
    seafood: -10,
  },
};

/**
 * Calculate the overlapping price range across all participants.
 * Returns [min, max] where min is the max of all minimums and max is the min of all maximums.
 * If there's no overlap, returns the closest compromise range.
 */
function getOverlappingPriceRange(participants: Participant[]): [number, number] {
  if (participants.length === 0) return [1, 4];

  const overlapMin = Math.max(...participants.map((p) => p.price_min));
  const overlapMax = Math.min(...participants.map((p) => p.price_max));

  // If there's a valid overlap, use it
  if (overlapMin <= overlapMax) {
    return [overlapMin, overlapMax];
  }

  // No perfect overlap — find the midpoint compromise
  const avgMin = Math.round(
    participants.reduce((sum, p) => sum + p.price_min, 0) / participants.length
  );
  const avgMax = Math.round(
    participants.reduce((sum, p) => sum + p.price_max, 0) / participants.length
  );

  return [Math.min(avgMin, avgMax), Math.max(avgMin, avgMax)];
}

/**
 * Calculate dietary compatibility modifier for a cuisine given all participants' dietary needs.
 * Returns a score adjustment (can be positive or negative).
 */
function getDietaryModifier(cuisineId: string, participants: Participant[]): number {
  let totalModifier = 0;

  for (const participant of participants) {
    for (const restriction of participant.dietary) {
      if (restriction === 'no-restrictions') continue;

      const affinities = DIETARY_CUISINE_AFFINITY[restriction];
      if (affinities && affinities[cuisineId] !== undefined) {
        totalModifier += affinities[cuisineId];
      }
    }
  }

  return totalModifier;
}

/**
 * Main matching algorithm.
 * Counts how many participants selected each cuisine, applies dietary modifiers,
 * scores each cuisine, and returns sorted results with Google Maps search URLs.
 */
export function calculateMatches(
  participants: Participant[],
  area: string
): MatchResult[] {
  if (participants.length === 0) return [];

  const totalParticipants = participants.length;
  const [priceMin, priceMax] = getOverlappingPriceRange(participants);
  const priceRange = formatPriceRange(priceMin, priceMax);

  // Count selections per cuisine
  const cuisineCounts = new Map<string, { matchedBy: string[]; missedBy: string[] }>();

  for (const cuisine of CUISINES) {
    const matchedBy: string[] = [];
    const missedBy: string[] = [];

    for (const participant of participants) {
      if (participant.cuisines.includes(cuisine.id)) {
        matchedBy.push(participant.name);
      } else {
        missedBy.push(participant.name);
      }
    }

    cuisineCounts.set(cuisine.id, { matchedBy, missedBy });
  }

  // Score each cuisine
  const results: MatchResult[] = [];

  for (const cuisine of CUISINES) {
    const counts = cuisineCounts.get(cuisine.id)!;
    const baseScore = (counts.matchedBy.length / totalParticipants) * 100;
    const dietaryModifier = getDietaryModifier(cuisine.id, participants);

    // Clamp score to 0-100
    const score = Math.max(0, Math.min(100, Math.round(baseScore + dietaryModifier)));

    // Only include cuisines with some relevance
    if (score > 0 || counts.matchedBy.length > 0) {
      results.push({
        cuisine: cuisine.label,
        score,
        matchedBy: counts.matchedBy,
        missedBy: counts.missedBy,
        priceRange,
        searchUrl: getGoogleMapsUrl(cuisine.label, area),
      });
    }
  }

  // Sort by score descending
  results.sort((a, b) => b.score - a.score);

  // Return top 10
  return results.slice(0, 10);
}

/**
 * Find "best compromise" cuisines — those that fit the most dietary restrictions
 * even if not everyone explicitly selected them.
 * Useful when direct matches have low scores.
 */
export function getBestCompromises(
  participants: Participant[],
  area: string
): MatchResult[] {
  if (participants.length === 0) return [];

  const totalParticipants = participants.length;
  const [priceMin, priceMax] = getOverlappingPriceRange(participants);
  const priceRange = formatPriceRange(priceMin, priceMax);

  // Collect all dietary restrictions
  const allDietary = new Set<string>();
  for (const participant of participants) {
    for (const d of participant.dietary) {
      if (d !== 'no-restrictions') allDietary.add(d);
    }
  }

  if (allDietary.size === 0) {
    // No dietary restrictions — compromises are the same as regular matches
    return calculateMatches(participants, area);
  }

  const results: MatchResult[] = [];

  for (const cuisine of CUISINES) {
    // Calculate dietary compatibility score
    let compatibilityScore = 0;
    let totalChecks = 0;

    for (const restriction of allDietary) {
      totalChecks++;
      const affinities = DIETARY_CUISINE_AFFINITY[restriction];
      if (!affinities || affinities[cuisine.id] === undefined) {
        // Neutral — assume moderately compatible
        compatibilityScore += 5;
      } else if (affinities[cuisine.id] > 0) {
        compatibilityScore += affinities[cuisine.id];
      } else {
        compatibilityScore += affinities[cuisine.id];
      }
    }

    // Normalize to 0-100 scale
    const maxPossible = totalChecks * 15; // 15 is the max affinity score
    const normalizedScore =
      totalChecks > 0
        ? Math.max(0, Math.min(100, Math.round(((compatibilityScore + maxPossible) / (2 * maxPossible)) * 100)))
        : 50;

    // Check who selected this cuisine
    const matchedBy: string[] = [];
    const missedBy: string[] = [];
    for (const participant of participants) {
      if (participant.cuisines.includes(cuisine.id)) {
        matchedBy.push(participant.name);
      } else {
        missedBy.push(participant.name);
      }
    }

    // Boost score slightly if people also selected it
    const selectionBoost = (matchedBy.length / totalParticipants) * 20;
    const finalScore = Math.min(100, Math.round(normalizedScore + selectionBoost));

    results.push({
      cuisine: cuisine.label,
      score: finalScore,
      matchedBy,
      missedBy,
      priceRange,
      searchUrl: getGoogleMapsUrl(cuisine.label, area),
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 10);
}
