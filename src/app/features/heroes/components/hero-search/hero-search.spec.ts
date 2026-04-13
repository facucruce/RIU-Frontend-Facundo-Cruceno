import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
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

  it('Debería emitir el valor de búsqueda tras el debounceTime', async () => {
    const spy = vi.spyOn(component.onSearch, 'emit');
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    component.searchControl.setValue('Super');

    await wait(150);
    expect(spy).not.toHaveBeenCalled();

    await wait(200);
    expect(spy).toHaveBeenCalledWith('Super');
  });
});
