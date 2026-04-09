import { Component, effect, inject, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { HeroForm } from '../../components/hero-form/hero-form';
import { Hero } from '../../../../core/models/hero';
import { HeroService } from '../../../../core/services/hero-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero-detail',
  imports: [MatCardModule, HeroForm],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.scss',
})
export class HeroDetail {
  private heroService = inject(HeroService);
  private router = inject(Router);

  id = input<string>();

  heroData = signal<Hero | null>(null);
  isEditMode = signal(false);

  constructor() {
    effect(() => {
      const heroId = this.id();
      if (heroId) {
        const hero = this.heroService.getHeroById(Number(heroId));
        if (hero) {
          this.heroData.set(hero);
          this.isEditMode.set(true);
        }
      }
    });
  }

  handleSave(hero: Hero): void {
    if (this.isEditMode()) {
      const updatedHero: Hero = { ...hero, id: this.heroData()!.id };
      this.heroService.updateHero(updatedHero);
    } else {
      this.heroService.addHero(hero);
    }
    this.goBack();
  }
  goBack(): void {
    this.router.navigate(['/heroes']);
  }
}
