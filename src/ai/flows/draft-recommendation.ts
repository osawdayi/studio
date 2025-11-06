'use server';

/**
 * @fileOverview An AI agent that provides draft recommendations for fantasy football.
 *
 * - draftRecommendation - A function that provides real-time draft recommendations.
 * - DraftRecommendationInput - The input type for the draftRecommendation function.
 * - DraftRecommendationOutput - The return type for the draftRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftRecommendationInputSchema = z.object({
  currentPick: z.number().describe('The current pick number in the draft.'),
  leagueSettings: z
    .string()
    .describe(
      'The league settings, including scoring rules, roster requirements, and number of teams.'
    ),
  opponentPicks: z
    .string()
    .describe('The picks made by other teams in the league.'),
});
export type DraftRecommendationInput = z.infer<typeof DraftRecommendationInputSchema>;

const DraftRecommendationOutputSchema = z.object({
  playerRecommendations: z
    .array(z.string())
    .describe(
      'An array of the top 3 player recommendations for the current draft position.'
    ),
  projectedTeamStrength: z.string().describe('The projected strength of the team after the pick.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});
export type DraftRecommendationOutput = z.infer<typeof DraftRecommendationOutputSchema>;

export async function draftRecommendation(
  input: DraftRecommendationInput
): Promise<DraftRecommendationOutput> {
  return draftRecommendationFlow(input);
}

const draftRecommendationPrompt = ai.definePrompt({
  name: 'draftRecommendationPrompt',
  input: {schema: DraftRecommendationInputSchema},
  output: {schema: DraftRecommendationOutputSchema},
  prompt: `You are an expert fantasy football analyst providing real-time draft recommendations.

  Current Pick: {{{currentPick}}}
  League Settings: {{{leagueSettings}}}
  Opponent Picks: {{{opponentPicks}}}

  Based on the current draft situation, provide the top 3 player recommendations, considering league settings and opponent picks.
  Explain the reasoning behind your recommendations and provide a projected team strength after the pick.
  Format your response as a JSON object with "playerRecommendations", "projectedTeamStrength", and "reasoning" fields.
  Make sure projectedTeamStrength gives a percentage on how strong your team will be compared to others at the current draft pick.
  projectedTeamStrength must be a string formatted like '75%'
  `,
});

const draftRecommendationFlow = ai.defineFlow(
  {
    name: 'draftRecommendationFlow',
    inputSchema: DraftRecommendationInputSchema,
    outputSchema: DraftRecommendationOutputSchema,
  },
  async input => {
    const {output} = await draftRecommendationPrompt(input);
    return output!;
  }
);
