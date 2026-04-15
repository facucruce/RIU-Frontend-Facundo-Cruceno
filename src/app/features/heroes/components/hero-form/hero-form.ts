import { ChangeDetectionStrategy, Component, inject, Input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hero } from '../../../../core/models/hero';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { InputUppercase } from '../../../../shared/directives/input-uppercase';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-hero-form',
  standalone: true,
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

  @Input() set heroInitialData(value: Hero | null) {
    if (value) {
      this.heroForm.patchValue(value, { emitEvent: false });
    } else {
      this.heroForm.reset();
    }
  }

  save = output<Omit<Hero, 'id'>>();
  cancel = output<void>();

  availablePowers = ['Vuelo', 'Fuerza', 'Velocidad', 'Invisibilidad', 'Rayos X'];

  heroForm = this.fb.group({
    name: ['', [Validators.required]],
    powers: [[] as string[]],
  });

  submit(): void {
    if (this.heroForm.invalid) return;
    this.save.emit(this.heroForm.getRawValue());
  }
}
