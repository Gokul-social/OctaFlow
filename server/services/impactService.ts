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

