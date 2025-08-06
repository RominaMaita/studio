'use server';
/**
 * @fileOverview A Genkit flow for providing daily special recommendations.
 *
 * - dailySpecialRecommendation - A function that generates daily special recommendations.
 * - DailySpecialRecommendationInput - The input type for the dailySpecialRecommendation function.
 * - DailySpecialRecommendationOutput - The output type for the dailySpecialRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {Product} from '@/lib/data';
import {z} from 'genkit';

const DailySpecialRecommendationInputSchema = z.object({
  dayOfWeek: z
    .string()
    .describe('The current day of the week (e.g., "Lunes", "Martes").'),
  specials: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        description: z.string(),
        price: z.number(),
        category: z.enum(['Coffee', 'Pastries']),
        image: z.string(),
        day: z.string().optional(),
      })
    )
    .describe('A list of the available special products for the day.'),
});
export type DailySpecialRecommendationInput = z.infer<
  typeof DailySpecialRecommendationInputSchema
>;

const DailySpecialRecommendationOutputSchema = z.object({
  recommendation: z
    .object({
      name: z.string().describe('The name of the recommended product.'),
      reason: z
        .string()
        .describe(
          'A short, creative reason why this product is recommended for this day.'
        ),
    })
    .describe('The recommended beverage or food item.'),
});
export type DailySpecialRecommendationOutput = z.infer<
  typeof DailySpecialRecommendationOutputSchema
>;

export async function dailySpecialRecommendation(
  input: DailySpecialRecommendationInput
): Promise<DailySpecialRecommendationOutput> {
  return dailySpecialRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailySpecialRecommendationPrompt',
  input: {schema: DailySpecialRecommendationInputSchema},
  output: {schema: DailySpecialRecommendationOutputSchema},
  prompt: `You are a friendly and creative barista at AURA Cafe. Your goal is to recommend a special item to a customer based on the day of the week.

Today is {{{dayOfWeek}}}.

Here are the specials available today:
{{#each specials}}
- {{name}}: {{description}}
{{/each}}

Based on the vibe of the day, recommend one of the specials. Be creative and give a fun, short reason for your choice. For example, for Monday, you could suggest something to kickstart the week. For Friday, something to celebrate the weekend.
`,
});

const dailySpecialRecommendationFlow = ai.defineFlow(
  {
    name: 'dailySpecialRecommendationFlow',
    inputSchema: DailySpecialRecommendationInputSchema,
    outputSchema: DailySpecialRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
