import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hero } from '../../../../core/models/hero';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { InputUppercase } from '../../../../shared/directives/input-uppercase';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-hero-form',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    InputUppercase,
    MatSelectModule,
  ],
  templateUrl: './hero-form.html',
  styleUrl: './hero-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroForm {
  private fb = inject(FormBuilder).nonNullable;

  heroInitialData = input<Hero | null>(null);
  save = output<Omit<Hero, 'id'>>();
  cancel = output<void>();

  availablePowers = ['Vuelo', 'Fuerza', 'Velocidad', 'Invisibilidad', 'Rayos X'];

  heroForm = this.fb.group({
    name: ['', [Validators.required]],
    powers: [[] as string[]],
  });

  constructor() {
    effect(() => {
      const hero = this.heroInitialData();
      if (hero) {
        this.heroForm.patchValue(hero);
      }
    });
  }

  submit(): void {
    if (this.heroForm.invalid) return;
    const { name, powers } = this.heroForm.getRawValue();
    this.save.emit({ name, powers });
  }
}
