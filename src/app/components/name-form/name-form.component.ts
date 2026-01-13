import { Component, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-name-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="compatibilityForm" (ngSubmit)="onSubmit()" class="space-y-6">
      <!-- Person A Input -->
      <div class="space-y-2">
        <label for="personA" class="block text-white font-medium">Your Name</label>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">💖</span>
          <input 
            type="text" 
            id="personA" 
            formControlName="personA"
            placeholder="Enter your name"
            class="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 
                   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
            [class.border-red-500]="personAControl?.invalid && personAControl?.touched"
          />
        </div>
        @if (personAControl?.invalid && personAControl?.touched) {
          <span class="text-red-400 text-sm">Please enter a valid name (min 2 characters)</span>
        }
      </div>

      <!-- Heart Divider -->
      <div class="flex justify-center py-2">
        <span class="text-2xl animate-pulse">❤️</span>
      </div>

      <!-- Person B Input -->
      <div class="space-y-2">
        <label for="personB" class="block text-white font-medium">Their Name</label>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg">💝</span>
          <input 
            type="text" 
            id="personB" 
            formControlName="personB"
            placeholder="Enter their name"
            class="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 
                   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
            [class.border-red-500]="personBControl?.invalid && personBControl?.touched"
          />
        </div>
        @if (personBControl?.invalid && personBControl?.touched) {
          <span class="text-red-400 text-sm">Please enter a valid name (min 2 characters)</span>
        }
      </div>

      <!-- Submit Button -->
      <button 
        type="submit" 
        [disabled]="compatibilityForm.invalid"
        class="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg
               shadow-lg hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300
               disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none
               flex items-center justify-center gap-2">
        <span>Calculate Love 💕</span>
        <span class="group-hover:rotate-12 transition-transform">✨</span>
      </button>
    </form>
  `
})
export class NameFormComponent {
  compatibilityForm: FormGroup;
  calculate = output<{ personA: string; personB: string }>();

  constructor(private fb: FormBuilder) {
    this.compatibilityForm = this.fb.group({
      personA: ['', [Validators.required, Validators.minLength(2)]],
      personB: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  onSubmit(): void {
    if (this.compatibilityForm.valid) {
      this.calculate.emit({
        personA: this.compatibilityForm.value.personA,
        personB: this.compatibilityForm.value.personB
      });
    }
  }

  get personAControl() {
    return this.compatibilityForm.get('personA');
  }

  get personBControl() {
    return this.compatibilityForm.get('personB');
  }
}
