import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <nav class="navbar glass-card">
      <div class="logo">
        <span class="text-gradient">Ala</span>Design
      </div>
      <div class="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Work</a>
        <a href="#contact" class="btn-glass-sm">Let's Talk</a>
      </div>
    </nav>
  `,
    styles: [`
    .navbar {
      position: fixed;
      top: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      width: clamp(300px, 90%, 1000px);
      height: 64px;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      border-radius: 100px !important; /* Force pill shape */
    }
    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -1px;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }
    a {
      text-decoration: none;
      color: var(--text-dim);
      font-weight: 500;
      transition: color 0.3s;
      font-size: 0.95rem;
    }
    a:hover {
      color: var(--primary);
    }
    .btn-glass-sm {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--glass-border);
      padding: 8px 18px;
      border-radius: 50px;
      color: white !important;
      font-size: 0.85rem;
    }
    .btn-glass-sm:hover {
      background: var(--primary);
      border-color: var(--primary);
    }
  `]
})
export class NavbarComponent { }
