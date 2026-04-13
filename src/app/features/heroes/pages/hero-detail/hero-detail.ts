import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { HeroForm } from '../../components/hero-form/hero-form';
import { Hero } from '../../../../core/models/hero';
import { HeroService } from '../../../../core/services/hero-service';
import { Router } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { of, switchMap } from 'rxjs';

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
  private destroyRef = inject(DestroyRef);

  id = input<string>();

  heroData = toSignal(
    toObservable(this.id).pipe(
      switchMap((heroId) => (heroId ? this.heroService.getHeroById(Number(heroId)) : of(null))),
    ),
    { initialValue: null },
  );
  isEditMode = computed(() => !!this.id());

  handleSave(hero: Omit<Hero, 'id'>): void {
    const currentHero = this.heroData();
    if (this.isEditMode() && currentHero) {
      this.heroService
        .updateHero({ ...hero, id: currentHero.id })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.goBack());
    } else {
      this.heroService
        .addHero(hero)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.goBack());
    }
  }
  goBack(): void {
    this.router.navigate(['/heroes']);
  }
}
