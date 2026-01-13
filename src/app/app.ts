import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 left-0 right-0 flex justify-between items-center px-8 py-4 bg-dark/80 backdrop-blur-md border-b border-white/10 z-50">
      <a routerLink="/" class="text-xl font-bold text-white hover:text-primary transition-colors">💕 LoveStat</a>
      <div class="flex gap-8">
        <a routerLink="/" routerLinkActive="text-primary" [routerLinkActiveOptions]="{exact: true}" 
           class="text-white/80 font-medium hover:text-primary transition-colors">Home</a>
        <a routerLink="/about" routerLinkActive="text-primary" 
           class="text-white/80 font-medium hover:text-primary transition-colors">About</a>
      </div>
    </nav>
    <div class="pt-16">
      <router-outlet />
    </div>
  `
})
export class AppComponent {}
