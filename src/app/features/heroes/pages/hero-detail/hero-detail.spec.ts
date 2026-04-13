import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroDetail } from './hero-detail';
import { HeroService } from '../../../../core/services/hero-service';
import { Router } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { signal } from '@angular/core';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { of } from 'rxjs';

describe('HeroDetail', () => {
  let component: HeroDetail;
  let fixture: ComponentFixture<HeroDetail>;

  const mockHeroService = {
    getHeroById: vi.fn(),
    addHero: vi.fn(),
    updateHero: vi.fn(),
    heroes: signal([]),
  };

  const mockRouter = { navigate: vi.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroDetail],
      providers: [
        provideAnimationsAsync('noop'),
        { provide: HeroService, useValue: mockHeroService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroDetail);
    component = fixture.componentInstance;
    vi.clearAllMocks();
  });

  it('debe crear el componente en modo creación', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    expect(component.isEditMode()).toBe(false);
  });

  it('debe entrar en modo edición si se recibe un ID válido', async () => {
    const mockHero = { id: 1, name: 'Superman' };
    mockHeroService.getHeroById.mockReturnValue(of(mockHero));

    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.isEditMode()).toBe(true);
    expect(component.heroData()).toEqual(mockHero);
  });

  it('debe llamar a addHero y navegar al guardar un héroe nuevo', async () => {
    mockHeroService.addHero.mockReturnValue(of({ id: 1, name: 'New' }));

    await component.handleSave({ name: 'New', powers: [] });

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes']);
  });

  it('debe navegar hacia atrás al llamar a goBack', () => {
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/heroes']);
  });
});
