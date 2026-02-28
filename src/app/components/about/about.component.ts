import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="about" class="about-section">
      <div class="glass-card about-content">
        <h2 class="text-gradient">About Me</h2>
        <p>I am a passionate developer focusing on creating immersive web experiences. By blending cutting-edge technologies like Angular and Three.js, I build applications that are not only functional but visually stunning.</p>
        <div class="skills-grid">
          <span class="skill-badge">Angular</span>
          <span class="skill-badge">Three.js</span>
          <span class="skill-badge">Firebase</span>
          <span class="skill-badge">GSAP</span>
          <span class="skill-badge">TypeScript</span>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .about-section {
      padding: 100px 20px;
      display: flex;
      justify-content: center;
    }
    .about-content {
      max-width: 900px;
      padding: 3rem;
    }
    h2 {
      font-size: 2.5rem;
      margin-bottom: 1.5rem;
    }
    p {
      font-size: 1.1rem;
      line-height: 1.8;
      color: var(--text-dim);
      margin-bottom: 2rem;
    }
    .skills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .skill-badge {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--glass-border);
      padding: 8px 16px;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
    }
  `]
})
export class AboutComponent { }
