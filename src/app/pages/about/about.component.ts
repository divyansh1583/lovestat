import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen py-8 px-4">
      <!-- Header -->
      <header class="max-w-3xl mx-auto mb-8">
        <a routerLink="/" class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4">
          ← Back to Calculator
        </a>
        <h1 class="text-4xl font-bold text-white">About LoveStat 💕</h1>
      </header>

      <!-- Content -->
      <main class="max-w-3xl mx-auto space-y-6">
        <!-- What is LoveStat -->
        <section class="p-6 rounded-2xl bg-card backdrop-blur-lg border border-card-border">
          <h2 class="text-2xl font-bold text-white mb-4">What is LoveStat?</h2>
          <p class="text-white/70 leading-relaxed">
            LoveStat is a fun, entertainment-based love compatibility calculator that 
            helps you discover the potential spark between you and your special someone. 
            Simply enter your names and let the magic happen! ✨
          </p>
        </section>

        <!-- How it Works -->
        <section class="p-6 rounded-2xl bg-card backdrop-blur-lg border border-card-border">
          <h2 class="text-2xl font-bold text-white mb-6">How it Works</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="text-center">
              <span class="text-4xl block mb-3">📝</span>
              <h3 class="text-lg font-semibold text-white mb-2">Name Analysis</h3>
              <p class="text-white/60 text-sm">Our algorithm analyzes the characters in both names using a special formula.</p>
            </div>
            <div class="text-center">
              <span class="text-4xl block mb-3">🔢</span>
              <h3 class="text-lg font-semibold text-white mb-2">Compatibility Score</h3>
              <p class="text-white/60 text-sm">We calculate a compatibility percentage from 0-100% based on name synergy.</p>
            </div>
            <div class="text-center">
              <span class="text-4xl block mb-3">💝</span>
              <h3 class="text-lg font-semibold text-white mb-2">Fun Messages</h3>
              <p class="text-white/60 text-sm">Get a personalized message based on your compatibility level!</p>
            </div>
          </div>
        </section>

        <!-- Coming Soon -->
        <section class="p-6 rounded-2xl bg-card backdrop-blur-lg border border-card-border">
          <h2 class="text-2xl font-bold text-white mb-4">Coming Soon 🚀</h2>
          <ul class="space-y-3 text-white/70">
            <li class="flex items-center gap-3">🌟 Horoscope-based compatibility</li>
            <li class="flex items-center gap-3">👤 Personal profiles with zodiac signs</li>
            <li class="flex items-center gap-3">📊 Compatibility history tracking</li>
            <li class="flex items-center gap-3">🤖 AI-powered insights</li>
          </ul>
        </section>

        <!-- Disclaimer -->
        <section class="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/30">
          <h2 class="text-2xl font-bold text-yellow-400 mb-4">⚠️ Disclaimer</h2>
          <p class="text-white/70 leading-relaxed">
            LoveStat is created purely for entertainment purposes. The compatibility 
            results are generated using a fun algorithm and should not be taken 
            seriously. Real relationships are built on communication, trust, and 
            genuine connection – not algorithms! 💖
          </p>
        </section>
      </main>

      <!-- Footer -->
      <footer class="max-w-3xl mx-auto mt-12 text-center text-white/50">
        <p>Made with 💕 by LoveStat Team</p>
        <p class="text-sm mt-1">Phase 1 • v1.0.0</p>
      </footer>
    </div>
  `
})
export class AboutComponent {}
