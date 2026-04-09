import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroSearch } from '../../components/hero-search/hero-search';
import { HeroTable } from '../../components/hero-table/hero-table';

@Component({
  selector: 'app-hero-list',
  imports: [MatIconModule, MatButtonModule, HeroTable, HeroSearch],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss',
})
export class HeroList {}
