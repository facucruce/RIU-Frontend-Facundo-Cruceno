import { Injectable, signal } from '@angular/core';
import { Hero } from '../models/hero';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  private readonly STORAGE_KEY = 'heroes';

  private heroesList = signal<Hero[]>(this.loadFromStorage());

  public heroes = this.heroesList.asReadonly();

  addHero(hero: Hero): void {
    const newHero: Hero = {
      id: Date.now(),
      name: hero.name.trim(),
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
