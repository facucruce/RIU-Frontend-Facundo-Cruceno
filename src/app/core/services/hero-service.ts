import { computed, Injectable, signal } from '@angular/core';
import { Hero } from '../models/hero';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private readonly STORAGE_KEY = 'heroes';
  private heroesList = signal<Hero[]>(this.loadFromStorage());
  private filterQuery = signal<string>('');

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

  getHeroById(id: number): Hero | undefined {
    return this.heroesList().find((hero) => hero.id === id);
  }

  addHero(hero: Hero): void {
    const maxId =
      this.heroesList().length > 0 ? Math.max(...this.heroesList().map((h) => h.id)) : 0;
    const newHero: Hero = {
      id: maxId + 1,
      name: hero.name.trim(),
      powers: hero.powers || [],
    };

    this.heroesList.update((currentList) => [...currentList, newHero]);
    this.saveToStorage();
  }

  updateHero(updatedHero: Hero): void {
    this.heroesList.update((currentList) =>
      currentList.map((hero) => (hero.id === updatedHero.id ? updatedHero : hero)),
    );
    this.saveToStorage();
  }

  deleteHero(heroId: number): void {
    this.heroesList.update((currentList) => currentList.filter((hero) => hero.id !== heroId));
    this.saveToStorage();
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.heroesList()));
  }

  private loadFromStorage(): Hero[] {
    const storedHeroes = localStorage.getItem(this.STORAGE_KEY);
    return storedHeroes ? JSON.parse(storedHeroes) : [];
  }
}
