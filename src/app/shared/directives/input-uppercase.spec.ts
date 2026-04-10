import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputUppercase } from './input-uppercase';
import { By } from '@angular/platform-browser';
import { describe, it, expect, beforeEach } from 'vitest';

describe('InputUppercase', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({}).compileComponents();
  });

  it('debería convertir el texto a mayúsculas al ingresar datos', () => {
    @Component({
      standalone: true,
      imports: [InputUppercase, ReactiveFormsModule],
      template: `<input [formControl]="control" appInputUppercase />`,
    })
    class TestComponent {
      control = new FormControl('');
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    const el = fixture.debugElement.query(By.css('input')).nativeElement;

    el.value = 'superman';
    el.dispatchEvent(new Event('input'));
    expect(el.value).toBe('SUPERMAN');
  });
});
