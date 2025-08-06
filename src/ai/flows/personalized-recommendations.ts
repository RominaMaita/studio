// src/ai/flows/personalized-recommendations.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized recommendations to users based on their past orders and preferences.
 *
 * - personalizedRecommendations - A function that generates personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the personalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The output type for the personalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to generate recommendations.'),
  pastOrders: z.array(z.string()).describe('A list of the user\'s past orders.'),
  preferences: z.string().describe('The user\'s stated preferences (e.g., \'likes sweet drinks, avoids caffeine\').'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of recommended beverages or food items.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function personalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a recommendation engine for AURA Cafe. Based on a user's past orders and preferences, you will recommend new beverages or food items that they might enjoy.

User ID: {{{userId}}}
Past Orders: {{#each pastOrders}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Preferences: {{{preferences}}}

Recommend three items the user might enjoy:
`, // Ensure the prompt recommends three items
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

