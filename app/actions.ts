'use server';

import { suggestPersonalizedTripPlans } from '@/ai/flows/suggest-personalized-trip-plans';
import type { Option } from '@/lib/types';

export async function getTripSuggestions(
  userInput: string,
  availableOptions: Option[]
) {
  try {
    const result = await suggestPersonalizedTripPlans({
      userInput,
      availableOptions: JSON.stringify(availableOptions),
    });
    return { success: true, plans: result.suggestedPlans };
  } catch (error) {
    console.error('Error in getTripSuggestions action:', error);
    return {
      success: false,
      error: 'I am having trouble coming up with suggestions right now. Please try again in a moment.',
    };
  }
}
