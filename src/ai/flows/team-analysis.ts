// src/ai/flows/team-analysis.ts
'use server';
/**
 * @fileOverview A fantasy football team analysis AI agent.
 *
 * - analyzeTeam - A function that handles the team analysis process.
 * - TeamAnalysisInput - The input type for the analyzeTeam function.
 * - TeamAnalysisOutput - The return type for the analyzeTeam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TeamAnalysisInputSchema = z.object({
  teamRoster: z
    .string()
    .describe('A list of players on the team, with position, and recent game scores.'),
  leagueSettings: z
    .string()
    .describe('The settings for the fantasy league, including scoring rules and roster requirements.'),
  currentStandings: z
    .string()
    .describe('The current standings of the league, including win/loss records.'),
});
export type TeamAnalysisInput = z.infer<typeof TeamAnalysisInputSchema>;

const TeamAnalysisOutputSchema = z.object({
  summary: z.string().describe('A summary of the team strengths and weaknesses.'),
  positionalAnalysis: z
    .string()
    .describe('An analysis of each position on the team, identifying strengths and weaknesses.'),
  tradeSuggestions: z
    .string()
    .describe('Suggestions for trades to improve the team.'),
  dropSuggestions: z
    .string()
    .describe('Suggestions for players to drop from the team.'),
  projectedPoints: z.number().describe('The projected weekly points for the team.'),
  playoffProbability: z
    .number()
    .describe('The probability of the team making the playoffs (0-1).'),
});
export type TeamAnalysisOutput = z.infer<typeof TeamAnalysisOutputSchema>;

export async function analyzeTeam(input: TeamAnalysisInput): Promise<TeamAnalysisOutput> {
  return analyzeTeamFlow(input);
}

const prompt = ai.definePrompt({
  name: 'teamAnalysisPrompt',
  input: {schema: TeamAnalysisInputSchema},
  output: {schema: TeamAnalysisOutputSchema},
  prompt: `You are an expert fantasy football analyst. Analyze the following team and provide insights.

Team Roster: {{{teamRoster}}}
League Settings: {{{leagueSettings}}}
Current Standings: {{{currentStandings}}}

Provide a summary of the team's strengths and weaknesses, an analysis of each position, trade suggestions, drop suggestions, projected weekly points, and playoff probability.`,
});

const analyzeTeamFlow = ai.defineFlow(
  {
    name: 'analyzeTeamFlow',
    inputSchema: TeamAnalysisInputSchema,
    outputSchema: TeamAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
