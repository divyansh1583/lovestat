import { Component, signal } from '@angular/core';
import { NameFormComponent } from '../../components/name-form/name-form.component';
import { ResultCardComponent } from '../../components/result-card/result-card.component';
import { CompatibilityService } from '../../services/compatibility.service';
import { CompatibilityResult } from '../../models/compatibility-result.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NameFormComponent, ResultCardComponent],
  template: `
    <div class="min-h-screen relative overflow-hidden">
      <!-- Floating hearts background -->
      <div class="fixed inset-0 pointer-events-none overflow-hidden">
        <span class="floating-heart absolute text-2xl opacity-60 top-[10%] left-[5%]" style="animation-delay: 0s">💕</span>
        <span class="floating-heart absolute text-3xl opacity-60 top-[20%] right-[10%]" style="animation-delay: 1s">💖</span>
        <span class="floating-heart absolute text-xl opacity-60 bottom-[30%] left-[15%]" style="animation-delay: 2s">💗</span>
        <span class="floating-heart absolute text-2xl opacity-60 top-[60%] right-[5%]" style="animation-delay: 1.5s">💝</span>
        <span class="floating-heart absolute text-xl opacity-60 bottom-[20%] right-[20%]" style="animation-delay: 0.5s">💘</span>
      </div>

      <!-- Hero section -->
      <header class="text-center pt-16 pb-8">
        <div class="flex items-center justify-center gap-3 mb-4">
          <span class="text-5xl">💕</span>
          <h1 class="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">LoveStat</h1>
        </div>
        <p class="text-white/70 text-lg">Discover your love compatibility</p>
      </header>

      <!-- Main content -->
      <main class="container mx-auto px-4 pb-20">
        @if (!result()) {
          <section class="flex justify-center">
            <div class="w-full max-w-md p-8 rounded-2xl bg-card backdrop-blur-lg border border-card-border shadow-2xl">
              <h2 class="text-2xl font-bold text-center text-white mb-2">Enter Your Names</h2>
              <p class="text-white/60 text-center mb-6">Find out how compatible you are!</p>
              <app-name-form (calculate)="onCalculate($event)" />
            </div>
          </section>
        } @else {
          <section class="flex flex-col items-center gap-6">
            <app-result-card [result]="result()!" />
            <button 
              (click)="resetCalculation()"
              class="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:shadow-primary/30 hover:scale-105 transition-all duration-300">
              Try Another Match 💫
            </button>
          </section>
        }
      </main>

      <!-- Footer -->
      <footer class="fixed bottom-0 left-0 right-0 text-center py-4 text-white/50 text-sm">
        <p>⚠️ All results are for entertainment purposes only</p>
      </footer>
    </div>
  `
})
export class HomeComponent {
  result = signal<CompatibilityResult | null>(null);

  constructor(private compatibilityService: CompatibilityService) {}

  onCalculate(data: { personA: string; personB: string }): void {
    const compatibilityResult = this.compatibilityService.calculateCompatibility(
      data.personA,
      data.personB
    );
    this.result.set(compatibilityResult);
  }

  resetCalculation(): void {
    this.result.set(null);
  }
}
