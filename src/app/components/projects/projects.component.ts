import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="projects" class="projects-section">
      <h2 class="section-title text-gradient glow">Featured Work</h2>
      <div class="projects-grid">
        <div *ngFor="let project of projects" class="glass-card project-card">
          <div class="project-img-placeholder"></div>
          <div class="project-info">
            <h3>{{project.title}}</h3>
            <p>{{project.desc}}</p>
            <div class="project-tags">
              <span *ngFor="let tag of project.tags">{{tag}}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .projects-section {
      padding: 100px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-title {
      text-align: center;
      font-size: 3rem;
      margin-bottom: 4rem;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2.5rem;
    }
    .project-card {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .project-img-placeholder {
      height: 200px;
      background: linear-gradient(135deg, #1e1e2f, #0f0f1a);
      position: relative;
    }
    .project-info {
      padding: 1.5rem;
    }
    h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    p {
      color: var(--text-dim);
      font-size: 0.95rem;
      margin-bottom: 1.5rem;
    }
    .project-tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .project-tags span {
      font-size: 0.75rem;
      background: rgba(192, 132, 252, 0.1);
      color: var(--primary);
      padding: 4px 10px;
      border-radius: 4px;
      border: 1px solid rgba(192, 132, 252, 0.2);
    }
  `]
})
export class ProjectsComponent {
    projects = [
        { title: 'AI Dashboard', desc: 'A minimalist admin panel with real-time data visualization.', tags: ['Angular', 'D3.js', 'Firebase'] },
        { title: 'NFT Marketplace', desc: 'A high-performance landing page for a digital art collection.', tags: ['Three.js', 'GSAP', 'Tailwind'] },
        { title: 'E-Commerce App', desc: 'A full-stack shopping experience with seamless payments.', tags: ['Angular', 'Node.js', 'Stripe'] }
    ];
}
