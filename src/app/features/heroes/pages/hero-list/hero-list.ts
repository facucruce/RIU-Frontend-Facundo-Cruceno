import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroSearch } from '../../components/hero-search/hero-search';
import { HeroTable } from '../../components/hero-table/hero-table';
import { Router } from '@angular/router';
import { HeroService } from '../../../../core/services/hero-service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeleteDialog } from '../../../../shared/components/confirm-delete-dialog/confirm-delete-dialog';
import { filter, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero-list',
  imports: [MatIconModule, MatButtonModule, HeroTable, HeroSearch],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroList implements OnInit {
  private heroService = inject(HeroService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  heroesList = this.heroService.filteredHeroes;

  ngOnInit(): void {
    this.heroService.setFilter('');
  }

  onSearch(term: string): void {
    this.heroService.setFilter(term);
  }

  createHero(): void {
    this.router.navigate(['/heroes/new']);
  }

  editHero(heroId: number): void {
    this.router.navigate([`/heroes/edit/${heroId}`]);
  }

  deleteHero(heroId: number): void {
    const hero = this.heroesList().find((h) => h.id === heroId);

    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '350px',
      data: { name: hero?.name || 'este héroe' },
    });

    dialogRef
      .afterClosed()
      .pipe(
        filter((result) => !!result),
        switchMap(() => this.heroService.deleteHero(heroId)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }
}
