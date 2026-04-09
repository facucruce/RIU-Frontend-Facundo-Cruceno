import { Directive, Host, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appInputUppercase]',
})
export class InputUppercase {
  private control = inject(NgControl, { optional: true });

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const start = input.selectionStart || 0;
    const end = input.selectionEnd || 0;
    const uppercaseValue = input.value.toUpperCase();
    input.value = uppercaseValue;
    this.control?.control?.setValue(uppercaseValue, { emitEvent: false });
    input.setSelectionRange(start, end);
  }
}
