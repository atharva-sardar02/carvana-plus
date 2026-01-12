import type { Vehicle } from '@/types/vehicle';
import type { UserPreferences } from '@/types/user';

interface OpenAIRelevanceResponse {
  score: number;
  reason: string;
}

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Calculate vehicle relevance using OpenAI
 */
export const getVehicleRelevanceWithAI = async (
  vehicle: Vehicle,
  preferences: UserPreferences,
  favoriteVehicles: Vehicle[]
): Promise<OpenAIRelevanceResponse | null> => {
  if (!OPENAI_API_KEY) {
    console.warn('OpenAI API key not configured');
    return null;
  }

  try {
    // Build context from user preferences
    const viewedSummary =
      preferences.viewedVehicles
        ?.slice(-10)
        .map((v) => `Viewed ${v.count} times`)
        .join(', ') || 'None';

    const favoritesSummary =
      favoriteVehicles
        .map((v) => `${v.year} ${v.make} ${v.model} ($${v.price.toLocaleString()})`)
        .join(', ') || 'None';

    const searchSummary =
      preferences.searchHistory
        ?.slice(-5)
        .map(
          (s) =>
            `Searched for ${s.filters.make || 'any make'}, ${s.filters.bodyStyle || 'any body style'}, price ${s.filters.minPrice || 0}-${s.filters.maxPrice || 'unlimited'}`
        )
        .join('; ') || 'None';

    const prompt = `You are an automotive recommendation AI. Calculate a relevance score (0-100) for this vehicle based on a user's preferences.

Vehicle:
- ${vehicle.year} ${vehicle.make} ${vehicle.model}
- Price: $${vehicle.price.toLocaleString()}
- Body Style: ${vehicle.bodyStyle}
- Mileage: ${vehicle.mileage.toLocaleString()} miles
- Condition: ${vehicle.condition}

User's History:
- Recently Viewed: ${viewedSummary}
- Favorite Vehicles: ${favoritesSummary}
- Recent Searches: ${searchSummary}
- Preferred Makes: ${preferences.preferredMakes?.join(', ') || 'None'}
- Preferred Body Styles: ${preferences.preferredBodyStyles?.join(', ') || 'None'}

Consider these factors:
1. Does the make/model match user's preferences?
2. Is the body style what they typically search for?
3. Is the price in their typical range?
4. Is it similar to their favorited vehicles?
5. Does it match recent search criteria?

Return ONLY valid JSON in this exact format (no markdown, no code blocks):
{"score": 85, "reason": "Brief explanation of why this score"}`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content:
              'You are a vehicle recommendation assistant. Always respond with valid JSON only.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content in OpenAI response');
    }

    // Parse JSON response
    const parsed = JSON.parse(content);

    return {
      score: Math.min(100, Math.max(0, parsed.score)),
      reason: parsed.reason || 'No reason provided',
    };
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    return null;
  }
};

/**
 * Calculate relevance for multiple vehicles with AI (batched)
 */
export const calculateRelevanceWithAI = async (
  vehicles: Vehicle[],
  preferences: UserPreferences,
  favoriteVehicles: Vehicle[]
): Promise<Map<string, OpenAIRelevanceResponse>> => {
  const scores = new Map<string, OpenAIRelevanceResponse>();

  // Process in batches to avoid rate limits (5 at a time)
  const batchSize = 5;
  for (let i = 0; i < vehicles.length; i += batchSize) {
    const batch = vehicles.slice(i, i + batchSize);
    const promises = batch.map((vehicle) =>
      getVehicleRelevanceWithAI(vehicle, preferences, favoriteVehicles)
        .then((result) => ({ vehicleId: vehicle.id, result }))
        .catch(() => ({ vehicleId: vehicle.id, result: null }))
    );

    const results = await Promise.all(promises);

    results.forEach(({ vehicleId, result }) => {
      if (result) {
        scores.set(vehicleId, result);
      }
    });

    // Small delay between batches to respect rate limits
    if (i + batchSize < vehicles.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  return scores;
};

