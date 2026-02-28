import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import * as THREE from 'three';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero-container">
      <div #rendererContainer class="canvas-wrapper"></div>
      <div #heroContent class="hero-content">
        <h1 class="text-gradient glow">Modern 3D Portfolio</h1>
        <p class="text-dim">Creative Developer & 3D Artist</p>
        <div class="cta-group">
          <button class="btn-premium">View Work</button>
          <button class="btn-glass">Contact Me</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-container {
      position: relative;
      width: 100%;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .canvas-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }
    .hero-content {
      position: relative;
      z-index: 2;
      text-align: center;
      padding: 2rem;
      max-width: 800px;
      opacity: 0; /* Hidden for GSAP entrance */
    }
    h1 {
      font-size: clamp(3rem, 8vw, 6rem);
      font-weight: 800;
      margin-bottom: 1rem;
      letter-spacing: -3px;
      line-height: 1.1;
    }
    p {
      font-size: 1.5rem;
      margin-bottom: 2.5rem;
      font-weight: 300;
    }
    .cta-group {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
    }
  `]
})
export class HeroComponent implements OnInit, AfterViewInit {
  @ViewChild('rendererContainer') rendererContainer!: ElementRef;
  @ViewChild('heroContent') heroContent!: ElementRef;

  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  sphere!: THREE.Mesh;

  ngOnInit() { }

  ngAfterViewInit() {
    this.initThree();
    this.animate();
    this.entranceAnimation();
  }

  entranceAnimation() {
    const content = this.heroContent.nativeElement;
    const items = content.children;

    gsap.fromTo(content,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    gsap.from(items, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'back.out(1.7)',
      delay: 0.5
    });
  }

  initThree() {
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.z = 5;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.rendererContainer.nativeElement.appendChild(this.renderer.domElement);

    // Create a cool 3D sphere with wireframe and glow
    const geometry = new THREE.IcosahedronGeometry(2, 4);
    const material = new THREE.MeshPhongMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    this.sphere = new THREE.Mesh(geometry, material);
    this.scene.add(this.sphere);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    this.scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x22d3ee, 2);
    pointLight.position.set(5, 5, 5);
    this.scene.add(pointLight);

    window.addEventListener('resize', () => this.onWindowResize());
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    this.sphere.rotation.x += 0.003;
    this.sphere.rotation.y += 0.003;

    this.renderer.render(this.scene, this.camera);
  }
}

