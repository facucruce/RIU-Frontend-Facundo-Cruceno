import { ChangeDetectionStrategy, Component, output, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero-search',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './hero-search.html',
  styleUrl: './hero-search.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSearch {
  onSearch = output<string>();
  searchControl = new FormControl('');

  private search$ = this.searchControl.valueChanges.pipe(debounceTime(300), distinctUntilChanged());

  searchTerm = toSignal(this.search$, { initialValue: '' });

  constructor() {
    effect(() => {
      const value = this.searchTerm();
      this.onSearch.emit(value || '');
    });
  }
}
