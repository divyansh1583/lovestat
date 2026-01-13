import { Component, input, computed } from '@angular/core';
import { CompatibilityResult } from '../../models/compatibility-result.model';

@Component({
  selector: 'app-result-card',
  standalone: true,
  template: `
    <div class="w-full max-w-md p-8 rounded-2xl bg-card backdrop-blur-lg border border-card-border shadow-2xl relative overflow-hidden">
      <!-- Names Display -->
      <div class="flex items-center justify-center gap-3 mb-8">
        <span class="text-xl font-semibold text-primary">{{ result().personA }}</span>
        <span class="text-2xl animate-pulse">💘</span>
        <span class="text-xl font-semibold text-secondary">{{ result().personB }}</span>
      </div>

      <!-- Percentage Circle -->
      <div class="relative w-40 h-40 mx-auto mb-8">
        <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90">
          <!-- Background circle -->
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="rgba(255,255,255,0.1)" 
            stroke-width="8"
          />
          <!-- Progress circle -->
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            [attr.stroke]="progressColor()"
            stroke-width="8"
            stroke-linecap="round"
            [style.stroke-dasharray]="strokeDasharray()"
            class="animate-progress"
          />
        </svg>
        <!-- Percentage text -->
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-4xl font-bold text-white">{{ result().percentage }}</span>
          <span class="text-lg text-white/60">%</span>
        </div>
      </div>

      <!-- Message Display -->
      <div class="text-center space-y-2">
        <span class="text-4xl block">{{ result().emoji }}</span>
        <p class="text-white/80 text-lg">{{ result().message }}</p>
      </div>

      <!-- Decorative sparkles -->
      <div class="absolute top-4 left-4 text-xl opacity-60 animate-pulse">✨</div>
      <div class="absolute top-4 right-4 text-xl opacity-60 animate-pulse" style="animation-delay: 0.5s">💫</div>
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-xl opacity-60 animate-pulse" style="animation-delay: 1s">⭐</div>
    </div>
  `
})
export class ResultCardComponent {
  result = input.required<CompatibilityResult>();

  progressColor = computed(() => {
    const percentage = this.result().percentage;
    if (percentage <= 20) return '#ff6b6b';
    if (percentage <= 50) return '#ffa726';
    if (percentage <= 80) return '#7c4dff';
    return '#ff69b4';
  });

  strokeDasharray = computed(() => {
    return `${this.result().percentage * 2.83}, 283`;
  });
}
