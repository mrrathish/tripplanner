'use server';
/**
 * @fileOverview Suggests personalized trip plans based on user preferences and available options at NatureStay.
 *
 * - suggestPersonalizedTripPlans - A function that analyzes chat input and suggests personalized trip plans.
 * - SuggestPersonalizedTripPlansInput - The input type for the suggestPersonalizedTripPlans function.
 * - SuggestPersonalizedTripPlansOutput - The return type for the suggestPersonalizedTripPlans function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPersonalizedTripPlansInputSchema = z.object({
  userInput: z.string().describe('The user input from the chat interface.'),
  availableOptions: z.string().describe('JSON string of available options at NatureStay (dining, attractions, events).'),
});
export type SuggestPersonalizedTripPlansInput = z.infer<typeof SuggestPersonalizedTripPlansInputSchema>;

const SuggestPersonalizedTripPlansOutputSchema = z.object({
  suggestedPlans: z.string().describe('A JSON string array of suggested trip plans based on user preferences and available options.'),
});
export type SuggestPersonalizedTripPlansOutput = z.infer<typeof SuggestPersonalizedTripPlansOutputSchema>;

export async function suggestPersonalizedTripPlans(input: SuggestPersonalizedTripPlansInput): Promise<SuggestPersonalizedTripPlansOutput> {
  return suggestPersonalizedTripPlansFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPersonalizedTripPlansPrompt',
  input: {schema: SuggestPersonalizedTripPlansInputSchema},
  output: {schema: SuggestPersonalizedTripPlansOutputSchema},
  prompt: `You are a trip planning expert for NatureStay homestay. Analyze the user's input and suggest personalized trip plans based on their preferences and available options.

User Input: {{{userInput}}}

Available Options (JSON format): {{{availableOptions}}}

Consider the available options and the user's expressed preferences to create a maximum of two compelling trip plans. Each plan should include specific activities, times, and any relevant details.  Return the plans as JSON array.
`,
});

const suggestPersonalizedTripPlansFlow = ai.defineFlow(
  {
    name: 'suggestPersonalizedTripPlansFlow',
    inputSchema: SuggestPersonalizedTripPlansInputSchema,
    outputSchema: SuggestPersonalizedTripPlansOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
