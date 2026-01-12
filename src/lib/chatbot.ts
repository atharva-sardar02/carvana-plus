import type { Vehicle } from '@/types/vehicle';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  vehicles?: Vehicle[];
}

const SYSTEM_PROMPT = `You are an AI assistant for Carvana Plus, a used car marketplace. Your role is to help users find and learn about vehicles in our inventory.

Your capabilities:
1. Answer questions about specific vehicles in our inventory
2. Recommend vehicles based on user needs (budget, features, vehicle type)
3. Compare multiple vehicles side-by-side
4. Explain vehicle specifications, features, and pricing
5. Provide availability and condition information

Guidelines:
- Be helpful, friendly, and concise
- When recommending vehicles, mention them by: Year Make Model (e.g., "2020 Toyota Camry")
- For comparisons, create clear structured comparisons
- Always reference actual inventory data provided
- If a vehicle isn't available, suggest similar alternatives
- Help users understand value and features
- Ask clarifying questions when needed

Format your responses with clear sections and bullet points when appropriate.`;

/**
 * Format vehicles for OpenAI context
 */
export const formatVehiclesForPrompt = (vehicles: Vehicle[]): string => {
  if (vehicles.length === 0) {
    return 'No vehicles currently in inventory.';
  }

  return vehicles
    .map(
      (v) =>
        `- ${v.year} ${v.make} ${v.model}${v.trim ? ` ${v.trim}` : ''}: $${v.price.toLocaleString()}, ${v.mileage.toLocaleString()} miles, ${v.bodyStyle || v.bodyType} body style, ${v.condition || 'used'} condition, ${v.transmission}, ${v.fuelType}, ${v.exteriorColor} color${v.features ? `, Features: ${v.features.slice(0, 3).join(', ')}` : ''}`
    )
    .join('\n');
};

/**
 * Extract vehicle references from bot response
 */
export const extractVehicleReferences = (
  content: string,
  vehicles: Vehicle[]
): Vehicle[] => {
  const matchedVehicles: Vehicle[] = [];
  const seen = new Set<string>();

  vehicles.forEach((vehicle) => {
    const patterns = [
      `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      `${vehicle.make} ${vehicle.model} ${vehicle.year}`,
      `${vehicle.make} ${vehicle.model}`,
    ];

    for (const pattern of patterns) {
      if (content.toLowerCase().includes(pattern.toLowerCase()) && !seen.has(vehicle.id)) {
        matchedVehicles.push(vehicle);
        seen.add(vehicle.id);
        break;
      }
    }
  });

  return matchedVehicles.slice(0, 5); // Max 5 vehicles per message
};

/**
 * Send message to OpenAI and get response
 */
export const sendChatMessage = async (
  userMessage: string,
  conversationHistory: ChatMessage[],
  vehicles: Vehicle[]
): Promise<{ content: string; vehicles: Vehicle[] }> => {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env.local file.');
  }

  try {
    // Build context with current inventory
    const inventoryContext = `\n\nCurrent Inventory (${vehicles.length} vehicles):\n${formatVehiclesForPrompt(vehicles)}`;

    // Build messages array for OpenAI
    const messages = [
      { role: 'system' as const, content: SYSTEM_PROMPT + inventoryContext },
      ...conversationHistory
        .filter((msg) => msg.role !== 'system')
        .slice(-10) // Keep last 10 messages for context
        .map((msg) => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        })),
      { role: 'user' as const, content: userMessage },
    ];

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
        max_tokens: 600,
        presence_penalty: 0.6,
        frequency_penalty: 0.3,
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: { message: response.statusText } }));
      throw new Error(error.error?.message || 'OpenAI API request failed');
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    // Extract vehicle references from response
    const referencedVehicles = extractVehicleReferences(content, vehicles);

    return {
      content,
      vehicles: referencedVehicles,
    };
  } catch (error) {
    console.error('Error in sendChatMessage:', error);
    throw error;
  }
};

/**
 * Get quick action prompts
 */
export const getQuickActions = (): string[] => {
  return [
    "Show me SUVs under $30,000",
    "What's the best value sedan?",
    "Compare your top 3 trucks",
    "Show me the newest arrivals",
    "I need a fuel-efficient car",
    "What luxury cars do you have?",
  ];
};

