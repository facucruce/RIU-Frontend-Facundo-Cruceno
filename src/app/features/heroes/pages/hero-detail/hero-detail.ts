import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroDetail {
  private heroService = inject(HeroService);
  private router = inject(Router);

  id = input<string>();

  heroData = computed(() => {
    const heroId = this.id();
    if (!heroId) return null;
    return this.heroService.getHeroById(Number(heroId)) ?? null;
  });
  isEditMode = computed(() => !!this.id());

  handleSave(hero: Omit<Hero, 'id'>): void {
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
