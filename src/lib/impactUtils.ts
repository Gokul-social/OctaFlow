export interface ImpactMetrics {
  output: number;
  capital: number;
  engagement: number;
}

export interface ImpactScore {
  score: number;
  badge: "high" | "moderate" | "low";
  label: string;
  emoji: string;
}

export function calculateImpactScore(
  output: number,
  capital: number,
  engagement: number
): number {
  if (capital === 0) return 0;
  
  const efficiency = output / capital;
  const engagementFactor = Math.log(engagement + 1);
  const score = Math.min(100, efficiency * engagementFactor * 20);
  return parseFloat(score.toFixed(2));
}

export function getImpactBadge(score: number): ImpactScore {
  if (score >= 80) {
    return {
      score,
      badge: "high",
      label: "High Impact",
      emoji: "🥇",
    };
  } else if (score >= 50) {
    return {
      score,
      badge: "moderate",
      label: "Moderate Impact",
      emoji: "🥈",
    };
  } else {
    return {
      score,
      badge: "low",
      label: "Needs Improvement",
      emoji: "🥉",
    };
  }
}

export function calculateProgramImpact(program: {
  output: number;
  capital: number;
  engagement: number;
}): ImpactScore {
  const score = calculateImpactScore(program.output, program.capital, program.engagement);
  return getImpactBadge(score);
}

// Mock impact data for demonstration
export const mockImpactData = [
  {
    id: "1",
    programName: "Ecosystem Grants",
    output: 85000,
    capital: 50000,
    engagement: 1500,
  },
  {
    id: "2",
    programName: "Developer Bounties",
    output: 42000,
    capital: 35000,
    engagement: 800,
  },
  {
    id: "3",
    programName: "Community Initiatives",
    output: 28000,
    capital: 28000,
    engagement: 1200,
  },
];

