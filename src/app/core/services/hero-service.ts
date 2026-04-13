import { computed, inject, Injectable, signal } from '@angular/core';
import { Hero } from '../models/hero';
import { Observable, of, delay, tap, finalize } from 'rxjs';
import { LoadingService } from './loading-service';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private readonly STORAGE_KEY = 'heroes';
  private heroesList = signal<Hero[]>(this.loadFromStorage());
  private filterQuery = signal<string>('');
  private loadingService = inject(LoadingService);

  public heroes = this.heroesList.asReadonly();
  public searchQuery = this.filterQuery.asReadonly();

  public filteredHeroes = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.heroesList();

    return this.heroesList().filter((hero) => hero.name.toLowerCase().includes(query));
  });

  setFilter(query: string): void {
    this.filterQuery.set(query);
  }

  getHeroById(id: number): Observable<Hero | null> {
    this.loadingService.show();
    const hero = this.heroesList().find((hero) => hero.id === id) || null;
    return of(hero).pipe(
      delay(500),
      finalize(() => this.loadingService.hide()),
    );
  }

  addHero(hero: Omit<Hero, 'id'>): Observable<Hero> {
    this.loadingService.show();
    const maxId =
      this.heroesList().length > 0 ? Math.max(...this.heroesList().map((h) => h.id)) : 0;
    const newHero: Hero = {
      id: maxId + 1,
      name: hero.name.trim(),
      powers: hero.powers || [],
    };

    return of(newHero).pipe(
      delay(500),
      tap((newHero) => {
        this.heroesList.update((currentList) => [...currentList, newHero]);
        this.saveToStorage();
      }),
      finalize(() => this.loadingService.hide()),
    );
  }

  updateHero(updatedHero: Hero): Observable<Hero> {
    this.loadingService.show();

    return of(updatedHero).pipe(
      delay(500),
      tap(() => {
        this.heroesList.update((currentList) =>
          currentList.map((hero) => (hero.id === updatedHero.id ? updatedHero : hero)),
        );
        this.saveToStorage();
      }),
      finalize(() => this.loadingService.hide()),
    );
  }

  deleteHero(heroId: number): Observable<void> {
    this.loadingService.show();

    return of(undefined).pipe(
      delay(500),
      tap(() => {
        this.heroesList.update((currentList) => currentList.filter((hero) => hero.id !== heroId));
        this.saveToStorage();
      }),
      finalize(() => this.loadingService.hide()),
    );
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.heroesList()));
  }

  private loadFromStorage(): Hero[] {
    const storedHeroes = localStorage.getItem(this.STORAGE_KEY);
    return storedHeroes ? JSON.parse(storedHeroes) : [];
  }
}
