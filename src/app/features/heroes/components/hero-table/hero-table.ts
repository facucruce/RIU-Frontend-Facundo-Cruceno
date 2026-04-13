import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Hero } from '../../../../core/models/hero';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hero-table',
  imports: [MatIconModule, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './hero-table.html',
  styleUrl: './hero-table.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroTable implements AfterViewInit {
  heroesList = input.required<Hero[]>();
  edit = output<number>();
  delete = output<number>();

  displayedColumns: string[] = ['id', 'name', 'powers', 'actions'];
  dataSource = new MatTableDataSource<Hero>();

  paginator = viewChild.required(MatPaginator);

  constructor() {
    effect(() => {
      this.dataSource.data = this.heroesList();
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator();
  }
}
