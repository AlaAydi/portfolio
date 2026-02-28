import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="contact-section">
      <div class="glass-card contact-form">
        <h2 class="text-gradient">Get In Touch</h2>
        <form #contactForm="ngForm" (ngSubmit)="onSubmit(contactForm.value, contactForm)">
          <div class="form-group">
            <label>Name</label>
            <input type="text" name="name" ngModel required placeholder="Your Name">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" name="email" ngModel required placeholder="your@email.com">
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea name="message" ngModel required rows="5" placeholder="How can I help?"></textarea>
          </div>
          <button type="submit" class="btn-premium" [disabled]="!contactForm.valid || loading()">
            {{ loading() ? 'Sending...' : 'Send Message' }}
          </button>
        </form>
        
        <div *ngIf="submitted" class="success-msg">
          <p>Thank you! Your message has been sent successfully.</p>
        </div>
        <div *ngIf="error" class="error-msg">
          <p>Something went wrong. Please try again later.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      padding: 100px 20px;
      display: flex;
      justify-content: center;
      background: linear-gradient(to bottom, transparent, var(--bg-accent));
    }
    .contact-form {
      max-width: 600px;
      width: 100%;
      padding: 3rem;
    }
    h2 {
      font-size: 2.5rem;
      margin-bottom: 2rem;
      text-align: center;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
      color: var(--text-dim);
    }
    input, textarea {
      width: 100%;
      padding: 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--glass-border);
      border-radius: 8px;
      color: white;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    input:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
    }
    button {
      width: 100%;
      margin-top: 1rem;
    }
    .success-msg {
      margin-top: 1.5rem;
      text-align: center;
      color: #10b981;
      font-weight: 500;
      animation: fadeIn 0.5s forwards;
    }
    .error-msg {
      margin-top: 1.5rem;
      text-align: center;
      color: #ef4444;
      font-weight: 500;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ContactComponent {
  private firebaseService = inject(FirebaseService);

  submitted = false;
  loading = signal(false);
  error = false;

  onSubmit(data: any, form: any) {
    this.loading.set(true);
    this.error = false;

    this.firebaseService.sendContactMessage(data).subscribe({
      next: () => {
        this.submitted = true;
        this.loading.set(false);
        form.reset();
        setTimeout(() => this.submitted = false, 5000);
      },
      error: (err) => {
        console.error('Submission error:', err);
        this.error = true;
        this.loading.set(false);
      }
    });
  }
}

