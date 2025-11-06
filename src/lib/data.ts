import type { Player } from './types';
import { getPlaceholderImage } from './placeholder-images';

export const players: Player[] = [
  { id: '1', name: 'Patrick Mahomes', position: 'QB', team: 'KC', avatar: getPlaceholderImage('player1'), projectedPoints: 25.5, lastWeekPoints: 28.2, matchup: 'vs. DEN', matchupDifficulty: 'Easy' },
  { id: '2', name: 'Christian McCaffrey', position: 'RB', team: 'SF', avatar: getPlaceholderImage('player2'), projectedPoints: 22.1, lastWeekPoints: 19.8, matchup: 'at LAR', matchupDifficulty: 'Medium' },
  { id: '3', name: 'Justin Jefferson', position: 'WR', team: 'MIN', avatar: getPlaceholderImage('player3'), projectedPoints: 19.8, lastWeekPoints: 22.5, matchup: 'vs. GB', matchupDifficulty: 'Medium' },
  { id: '4', name: 'Travis Kelce', position: 'TE', team: 'KC', avatar: getPlaceholderImage('player4'), projectedPoints: 15.6, lastWeekPoints: 12.1, matchup: 'vs. DEN', matchupDifficulty: 'Easy' },
  { id: '5', name: 'Amon-Ra St. Brown', position: 'WR', team: 'DET', avatar: getPlaceholderImage('player5'), projectedPoints: 17.2, lastWeekPoints: 18.9, matchup: 'at CHI', matchupDifficulty: 'Hard' },
  { id: '6', name: 'Bijan Robinson', position: 'RB', team: 'ATL', avatar: getPlaceholderImage('player6'), projectedPoints: 16.5, lastWeekPoints: 14.3, matchup: 'vs. CAR', matchupDifficulty: 'Easy' },
  { id: '7', name: 'Lamar Jackson', position: 'QB', team: 'BAL', avatar: getPlaceholderImage('player7'), projectedPoints: 23.8, lastWeekPoints: 21.7, matchup: 'vs. PIT', matchupDifficulty: 'Hard' },
  { id: '8', name: 'Tyreek Hill', position: 'WR', team: 'MIA', avatar: getPlaceholderImage('player8'), projectedPoints: 20.2, lastWeekPoints: 35.1, matchup: 'at NE', matchupDifficulty: 'Medium' },
];

export const chartData = [
  { name: 'Week 1', 'Tyreek Hill': 21.3, 'Amon-Ra St. Brown': 15.2 },
  { name: 'Week 2', 'Tyreek Hill': 14.8, 'Amon-Ra St. Brown': 19.7 },
  { name: 'Week 3', 'Tyreek Hill': 25.6, 'Amon-Ra St. Brown': 12.3 },
  { name: 'Week 4', 'Tyreek Hill': 35.1, 'Amon-Ra St. Brown': 18.9 },
];
