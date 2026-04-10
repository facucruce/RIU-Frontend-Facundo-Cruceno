import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroSearch } from './hero-search';

describe('HeroSearch', () => {
  let component: HeroSearch;
  let fixture: ComponentFixture<HeroSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Debería emitir el valor de búsqueda al cambiar el input', async () => {
    const spy = vi.spyOn(component.onSearch, 'emit');

    component.search.set('Superman');
    await fixture.whenStable();

    expect(spy).toHaveBeenCalledWith('Superman');
  });
});
