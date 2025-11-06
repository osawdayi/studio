'use server';

/**
 * @fileOverview A weekly lineup optimization AI agent.
 *
 * - weeklyLineupOptimization - A function that handles the lineup optimization process.
 * - WeeklyLineupOptimizationInput - The input type for the weeklyLineupOptimization function.
 * - WeeklyLineupOptimizationOutput - The return type for the weeklyLineupOptimization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeeklyLineupOptimizationInputSchema = z.object({
  teamRoster: z.array(
    z.object({
      playerName: z.string().describe('The name of the player.'),
      position: z.string().describe('The position of the player.'),
      matchup: z.string().describe('The upcoming game matchup for the player.'),
      injuryStatus: z
        .string()
        .describe('The injury status of the player (e.g., healthy, injured, questionable).'),
      byeWeek: z.boolean().describe('Whether the player has a bye week this week.'),
      predictedPoints: z
        .number()
        .describe('The predicted fantasy points for the player this week.'),
    })
  ).describe('The current team roster with player details.'),
  rosterRequirements: z
    .record(z.number())
    .describe('The roster requirements for each position (e.g., {QB: 1, RB: 2, WR: 2, TE: 1, FLEX: 1}).'),
});
export type WeeklyLineupOptimizationInput = z.infer<typeof WeeklyLineupOptimizationInputSchema>;

const WeeklyLineupOptimizationOutputSchema = z.object({
  recommendedLineup: z.array(
    z.object({
      playerName: z.string().describe('The name of the player.'),
      position: z.string().describe('The position of the player.'),
      predictedPoints: z.number().describe('The predicted fantasy points for the player.'),
      reasoning: z
        .string()
        .describe('The reasoning behind including this player in the lineup.'),
    })
  ).describe('The recommended starting lineup.'),
  alternativeLineupOptions: z.array(
    z.object({
      playerName: z.string().describe('The name of the player.'),
      position: z.string().describe('The position of the player.'),
      predictedPoints: z.number().describe('The predicted fantasy points for the player.'),
      reasoning: z
        .string()
        .describe('The reasoning behind including this player in the lineup.'),
    })
  ).describe('Alternative lineup options with reasoning.'),
  projectedPoints: z.number().describe('The total projected points for the recommended lineup.'),
});
export type WeeklyLineupOptimizationOutput = z.infer<typeof WeeklyLineupOptimizationOutputSchema>;

export async function weeklyLineupOptimization(
  input: WeeklyLineupOptimizationInput
): Promise<WeeklyLineupOptimizationOutput> {
  return weeklyLineupOptimizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weeklyLineupOptimizationPrompt',
  input: {schema: WeeklyLineupOptimizationInputSchema},
  output: {schema: WeeklyLineupOptimizationOutputSchema},
  prompt: `You are an expert fantasy football analyst. Given the team roster and roster requirements, you will generate the optimal starting lineup to maximize the total predicted points.

Team Roster:
{{#each teamRoster}}
- {{playerName}} ({{position}}): Matchup - {{matchup}}, Injury Status - {{injuryStatus}}, Bye Week - {{byeWeek}}, Predicted Points - {{predictedPoints}}
{{/each}}

Roster Requirements:
{{#each (lookup rosterRequirements ".")}}
- {{@key}}: {{this}}
{{/each}}


Consider each player's matchup, injury status, bye week, and predicted points when making your recommendations. Adhere to the roster requirements strictly. Provide clear reasoning for each player included in the recommended lineup and suggest alternative lineup options.

Output the recommended lineup, alternative lineup options, and total projected points for the recommended lineup in JSON format.
`,
});

const weeklyLineupOptimizationFlow = ai.defineFlow(
  {
    name: 'weeklyLineupOptimizationFlow',
    inputSchema: WeeklyLineupOptimizationInputSchema,
    outputSchema: WeeklyLineupOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
