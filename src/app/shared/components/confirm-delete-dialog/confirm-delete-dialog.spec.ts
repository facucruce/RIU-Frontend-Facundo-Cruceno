import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmDeleteDialog } from './confirm-delete-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('ConfirmDeleteDialog', () => {
  let component: ConfirmDeleteDialog;
  let fixture: ComponentFixture<ConfirmDeleteDialog>;

  const mockDialogRef = {
    close: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmDeleteDialog],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { name: 'Superman' } },
        { provide: MatDialogRef, useValue: mockDialogRef },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmDeleteDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debería tener el nombre del héroe en los datos del diálogo', () => {
    expect(component.hero.name).toBe('Superman');
  });

  it('debería cerrar el diálogo al llamar a onNoClick', () => {
    const dialogRef = TestBed.inject(MatDialogRef);
    const spy = vi.spyOn(dialogRef, 'close');

    component.onNoClick();

    expect(spy).toHaveBeenCalled();
  });
});
