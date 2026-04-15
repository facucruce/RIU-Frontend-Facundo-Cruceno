import { Directive, ElementRef, Renderer2, forwardRef, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: '[appInputUppercase]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputUppercase),
      multi: true,
    },
  ],
  host: {
    '(input)': 'onInput($event.target)',
    '(blur)': 'onTouched()',
  },
})
export class InputUppercase implements ControlValueAccessor {
  private readonly renderer = inject(Renderer2);
  private readonly elementRef = inject(ElementRef);

  onChange = (value: string) => {};
  onTouched = () => {};

  onInput(target: EventTarget | null): void {
    if (!(target instanceof HTMLInputElement)) return;

    const start = target.selectionStart;
    const end = target.selectionEnd;
    const uppercaseValue = target.value.toUpperCase();

    this.onChange(uppercaseValue);

    this.renderer.setProperty(target, 'value', uppercaseValue);

    target.setSelectionRange(start, end);
  }

  writeValue(value: any): void {
    const normalizedValue = value ? String(value).toUpperCase() : '';
    this.renderer.setProperty(this.elementRef.nativeElement, 'value', normalizedValue);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(this.elementRef.nativeElement, 'disabled', isDisabled);
  }
}
