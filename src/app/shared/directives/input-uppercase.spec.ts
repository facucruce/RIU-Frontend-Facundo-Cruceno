import { TestBed } from '@angular/core/testing';
import { InputUppercase } from './input-uppercase';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
  standalone: true,
  imports: [InputUppercase],
  template: `<input appInputUppercase />`,
})
class HostComponent {}

describe('InputUppercase', () => {
  it('debería convertir el texto a mayúsculas al ingresar datos', () => {
    const fixture = TestBed.configureTestingModule({
      imports: [HostComponent],
    }).createComponent(HostComponent);

    const inputEl = fixture.debugElement.query(By.directive(InputUppercase)).nativeElement;

    inputEl.value = 'superman';
    inputEl.dispatchEvent(new Event('input'));

    expect(inputEl.value).toBe('SUPERMAN');
  });
});
