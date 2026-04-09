import { Component, effect, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-hero-search',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, FormsModule],
  templateUrl: './hero-search.html',
  styleUrl: './hero-search.scss',
  standalone: true,
})
export class HeroSearch {
  onSearch = output<string>();
  search = signal<string>('');

  constructor() {
    effect(() => {
      this.onSearch.emit(this.search());
    });
  }
}
