export interface CompatibilityResult {
  personA: string;
  personB: string;
  percentage: number;
  message: string;
  emoji: string;
}

export interface CompatibilityMessage {
  minPercentage: number;
  maxPercentage: number;
  message: string;
  emoji: string;
}
