import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HeroList } from './hero-list';
import { HeroService } from '../../../../core/services/hero-service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { signal } from '@angular/core';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('HeroList', () => {
  let component: HeroList;
  let fixture: ComponentFixture<HeroList>;

  const mockHeroService = {
    filteredHeroes: signal([
      { id: 1, name: 'Superman' },
      { id: 2, name: 'Batman' },
    ]),
    setFilter: vi.fn(),
    deleteHero: vi.fn(),
  };

  const mockRouter = {
    navigate: vi.fn(),
  };

  const mockDialog = {
    open: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [HeroList],
      providers: [
        provideAnimationsAsync('noop'),
        { provide: HeroService, useValue: mockHeroService },
        { provide: Router, useValue: mockRouter },
        { provide: MatDialog, useValue: mockDialog },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe navegar a la página de creación', () => {
    component.createHero();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes/new']);
  });

  it('debe navegar a la página de edición con el ID correcto', () => {
    component.editHero(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes/edit/1']);
  });

  it('debe abrir el diálogo de confirmación y eliminar al héroe si se confirma', async () => {
    mockDialog.open.mockReturnValue({
      afterClosed: () => of(true),
    });

    mockHeroService.deleteHero.mockReturnValue(of(null));

    component.deleteHero(1);

    expect(mockHeroService.deleteHero).toHaveBeenCalledWith(1);
  });

  it('no debe eliminar al héroe si se cancela el diálogo', async () => {
    mockDialog.open.mockReturnValue({
      afterClosed: () => of(false),
    });

    await component.deleteHero(1);

    expect(mockHeroService.deleteHero).not.toHaveBeenCalled();
  });
});
