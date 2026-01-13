import { Injectable } from '@angular/core';
import { CompatibilityResult, CompatibilityMessage } from '../models/compatibility-result.model';

@Injectable({
  providedIn: 'root'
})
export class CompatibilityService {
  private readonly messageRanges: CompatibilityMessage[] = [
    { minPercentage: 0, maxPercentage: 20, message: 'Just friends', emoji: '😅' },
    { minPercentage: 21, maxPercentage: 50, message: "There's a spark", emoji: '👀' },
    { minPercentage: 51, maxPercentage: 80, message: 'Strong connection', emoji: '💕' },
    { minPercentage: 81, maxPercentage: 100, message: 'Soulmates', emoji: '✨' }
  ];

  /**
   * Calculate compatibility between two names using a deterministic algorithm.
   * Same names always produce the same result.
   */
  calculateCompatibility(personA: string, personB: string): CompatibilityResult {
    const percentage = this.calculatePercentage(personA, personB);
    const { message, emoji } = this.getMessageForPercentage(percentage);

    return {
      personA: personA.trim(),
      personB: personB.trim(),
      percentage,
      message,
      emoji
    };
  }

  /**
   * Deterministic algorithm:
   * 1. Convert names to lowercase
   * 2. Remove spaces
   * 3. Combine strings
   * 4. Sum ASCII values of characters
   * 5. Modulo 101 for percentage (0-100)
   */
  private calculatePercentage(personA: string, personB: string): number {
    const cleanA = personA.toLowerCase().replace(/\s/g, '');
    const cleanB = personB.toLowerCase().replace(/\s/g, '');
    const combined = cleanA + cleanB;

    let asciiSum = 0;
    for (let i = 0; i < combined.length; i++) {
      asciiSum += combined.charCodeAt(i);
    }

    return asciiSum % 101;
  }

  private getMessageForPercentage(percentage: number): { message: string; emoji: string } {
    const range = this.messageRanges.find(
      r => percentage >= r.minPercentage && percentage <= r.maxPercentage
    );
    return range || { message: 'Unknown', emoji: '❓' };
  }
}
