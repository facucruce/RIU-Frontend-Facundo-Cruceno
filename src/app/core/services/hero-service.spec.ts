import { TestBed } from '@angular/core/testing';
import { HeroService } from './hero-service';
import { describe, beforeEach, it, expect } from 'vitest';

describe('HeroService', () => {
  let service: HeroService;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [HeroService],
    });

    service = TestBed.inject(HeroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('debería agregar un héroe', () => {
    const newHero = { name: 'Superman' } as any;
    service.addHero(newHero);

    const heroes = service.heroes();
    expect(heroes.length).toBe(1);
    expect(heroes[0].name).toBe('Superman');
    expect(heroes[0].id).toBe(1);
  });

  it('debería filtrar héroes por nombre', () => {
    service.addHero({ name: 'Spiderman' } as any);
    service.addHero({ name: 'Superman' } as any);

    service.setFilter('man');

    expect(service.filteredHeroes().length).toBe(2);

    service.setFilter('Spider');
    expect(service.filteredHeroes().length).toBe(1);
    expect(service.filteredHeroes()[0].name).toBe('Spiderman');
  });

  it('debería obtener un héroe por ID', () => {
    const newHero = { name: 'Superman' } as any;
    service.addHero(newHero);

    const hero = service.getHeroById(1);
    expect(hero).toBeTruthy();
    expect(hero?.name).toBe('Superman');
  });

  it('debería actualizar un héroe', () => {
    const newHero = { name: 'Superman' } as any;
    service.addHero(newHero);

    const updatedHero = { id: 1, name: 'Superman Actualizado' };
    service.updateHero(updatedHero);

    const hero = service.getHeroById(1);
    expect(hero).toBeTruthy();
    expect(hero?.name).toBe('Superman Actualizado');
  });

  it('debería eliminar un héroe', () => {
    const newHero = { name: 'Superman' } as any;
    service.addHero(newHero);

    service.deleteHero(1);
    const hero = service.getHeroById(1);
    expect(hero).toBeUndefined();
  });

  it('deberia almacenar en localStorage', () => {
    const newHero = { name: 'Superman' } as any;
    service.addHero(newHero);

    const storedHeroes = localStorage.getItem('heroes');
    expect(storedHeroes).toBeTruthy();

    const heroesArray = JSON.parse(storedHeroes!);
    expect(heroesArray.length).toBe(1);
    expect(heroesArray[0].name).toBe('Superman');
  });

  it('debería cargar héroes desde localStorage', () => {
    const heroData = [{ id: 1, name: 'Superman' }];
    localStorage.setItem('heroes', JSON.stringify(heroData));

    const newService = new HeroService();
    expect(newService.heroes().length).toBe(1);
    expect(newService.heroes()[0].name).toBe('Superman');
  });
});
