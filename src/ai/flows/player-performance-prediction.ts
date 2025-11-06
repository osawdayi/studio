'use server';

/**
 * @fileOverview Predicts weekly fantasy points for each player, including confidence intervals and injury risk assessment.
 *
 * - predictPlayerPerformance - A function that handles the player performance prediction process.
 * - PredictPlayerPerformanceInput - The input type for the predictPlayerPerformance function.
 * - PredictPlayerPerformanceOutput - The return type for the predictPlayerPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPlayerPerformanceInputSchema = z.object({
  playerId: z.string().describe('The ID of the player to predict performance for.'),
  week: z.number().describe('The week number to predict performance for.'),
  season: z.number().describe('The season year to predict performance for.'),
});
export type PredictPlayerPerformanceInput = z.infer<
  typeof PredictPlayerPerformanceInputSchema
>;

const PredictPlayerPerformanceOutputSchema = z.object({
  predictedPoints: z
    .number()
    .describe('The predicted fantasy points for the player in the given week.'),
  confidenceIntervalLow: z
    .number()
    .describe('The lower bound of the confidence interval for the prediction.'),
  confidenceIntervalHigh: z
    .number()
    .describe('The upper bound of the confidence interval for the prediction.'),
  injuryRisk: z.string().describe('The assessment of injury risk for the player.'),
});
export type PredictPlayerPerformanceOutput = z.infer<
  typeof PredictPlayerPerformanceOutputSchema
>;

export async function predictPlayerPerformance(
  input: PredictPlayerPerformanceInput
): Promise<PredictPlayerPerformanceOutput> {
  return predictPlayerPerformanceFlow(input);
}

const predictPlayerPerformancePrompt = ai.definePrompt({
  name: 'predictPlayerPerformancePrompt',
  input: {schema: PredictPlayerPerformanceInputSchema},
  output: {schema: PredictPlayerPerformanceOutputSchema},
  prompt: `You are an expert fantasy football analyst. Given the player ID, week, and season, predict the player's fantasy football performance for that week.

  Player ID: {{{playerId}}}
  Week: {{{week}}}
  Season: {{{season}}}

  Consider historical performance, recent game data, injury reports, and any other relevant factors. Provide a predicted fantasy points total, a confidence interval (low and high), and an injury risk assessment.
  Return the response in JSON format.
  `,
});

const predictPlayerPerformanceFlow = ai.defineFlow(
  {
    name: 'predictPlayerPerformanceFlow',
    inputSchema: PredictPlayerPerformanceInputSchema,
    outputSchema: PredictPlayerPerformanceOutputSchema,
  },
  async input => {
    const {output} = await predictPlayerPerformancePrompt(input);
    return output!;
  }
);
