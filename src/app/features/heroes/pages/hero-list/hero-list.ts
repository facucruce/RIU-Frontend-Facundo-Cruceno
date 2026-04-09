import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroSearch } from '../../components/hero-search/hero-search';
import { HeroTable } from '../../components/hero-table/hero-table';
import { Router } from '@angular/router';
import { HeroService } from '../../../../core/services/hero-service';

@Component({
  selector: 'app-hero-list',
  imports: [MatIconModule, MatButtonModule, HeroTable, HeroSearch],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss',
})
export class HeroList {
  private heroService = inject(HeroService);
  private router = inject(Router);

  heroesList = computed(() => {
    const term = this.searchQuery().toLowerCase();
    const allHeroes = this.heroService.heroes();
    return allHeroes.filter((h) => h.name.toLowerCase().includes(term));
  });

  searchQuery = signal('');

  filterHeroes(search: string): void {
    this.searchQuery.set(search);
  }

  createHero(): void {
    this.router.navigate(['/heroes/new']);
  }

  editHero(heroId: number): void {
    this.router.navigate([`/heroes/edit/${heroId}`]);
  }

  deleteHero(heroId: number): void {
    this.heroService.deleteHero(heroId);
  }
}
