import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ComponentFixture, TestBed } from '@angular/core/testing';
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
    heroes: signal([
      { id: 1, name: 'Superman' },
      { id: 2, name: 'Batman' },
    ]),
    getHeroById: vi.fn(),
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

  it('debe filtrar los héroes según el término de búsqueda (computed)', async () => {
    component.filterHeroes('super');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.heroesList().length).toBe(1);
    expect(component.heroesList()[0].name).toBe('Superman');
  });

  it('debe navegar a la página de creación', () => {
    component.createHero();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes/new']);
  });

  it('debe navegar a la página de edición con el ID correcto', () => {
    component.editHero(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes/edit/1']);
  });

  it('debe abrir el diálogo de confirmación y eliminar al héroe si se confirma', () => {
    const heroId = 1;
    mockHeroService.getHeroById.mockReturnValue({ id: heroId, name: 'Superman' });

    mockDialog.open.mockReturnValue({
      afterClosed: () => of(true),
    });

    component.deleteHero(heroId);

    expect(mockDialog.open).toHaveBeenCalled();
    expect(mockHeroService.deleteHero).toHaveBeenCalledWith(heroId);
  });

  it('no debe eliminar al héroe si se cancela el diálogo', () => {
    const heroId = 1;
    mockDialog.open.mockReturnValue({
      afterClosed: () => of(false),
    });

    component.deleteHero(heroId);

    expect(mockHeroService.deleteHero).not.toHaveBeenCalled();
  });
});
