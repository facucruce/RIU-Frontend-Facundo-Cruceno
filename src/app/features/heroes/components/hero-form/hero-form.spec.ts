import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { HeroForm } from './hero-form';

describe('HeroForm', () => {
  let component: HeroForm;
  let fixture: ComponentFixture<HeroForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroForm],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Debería emitir el héroe al enviar el formulario', () => {
    const spy = vi.spyOn(component.save, 'emit');

    component.heroForm.setValue({ name: 'Superman', powers: [] });
    fixture.detectChanges();

    component.submit();

    expect(spy).toHaveBeenCalledWith({ name: 'Superman', powers: [] });
  });
});
