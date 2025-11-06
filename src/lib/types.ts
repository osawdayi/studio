export type Player = {
  id: string;
  name: string;
  position: 'QB' | 'RB' | 'WR' | 'TE' | 'K' | 'DEF';
  team: string;
  avatar: string; // url
  projectedPoints: number;
  lastWeekPoints: number;
  matchup: string;
  matchupDifficulty: 'Easy' | 'Medium' | 'Hard';
};

export type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};
