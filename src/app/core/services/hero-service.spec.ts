import { TestBed } from '@angular/core/testing';
import { HeroService } from './hero-service';
import { firstValueFrom } from 'rxjs';
import { describe, beforeEach, it, expect } from 'vitest';

describe('HeroService', () => {
  let service: HeroService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [HeroService] });
    service = TestBed.inject(HeroService);
  });

  it('debería agregar un héroe', async () => {
    await firstValueFrom(service.addHero({ name: 'Superman', powers: [] }));

    expect(service.heroes().length).toBe(1);
    expect(service.heroes()[0].name).toBe('Superman');
  });

  it('debería obtener un héroe por ID o null', async () => {
    await firstValueFrom(service.addHero({ name: 'Superman', powers: [] }));

    const foundHero = await firstValueFrom(service.getHeroById(1));
    expect(foundHero?.name).toBe('Superman');

    const missingHero = await firstValueFrom(service.getHeroById(99));
    expect(missingHero).toBeNull();
  });

  it('debería actualizar un héroe', async () => {
    await firstValueFrom(service.addHero({ name: 'Superman', powers: [] }));

    await firstValueFrom(service.updateHero({ id: 1, name: 'Batman', powers: [] }));

    expect(service.heroes()[0].name).toBe('Batman');
    expect(localStorage.getItem('heroes')).toContain('Batman');
  });

  it('debería eliminar un héroe', async () => {
    await firstValueFrom(service.addHero({ name: 'Superman', powers: [] }));

    await firstValueFrom(service.deleteHero(1));
    const hero = await firstValueFrom(service.getHeroById(1));
    expect(hero).toBeNull();
  });
});
