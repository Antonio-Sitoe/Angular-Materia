import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  standalone: true,
})
export class Button {
  @Input({ required: true, alias: 'text' }) buttonText: string = '';
  @Input() class: string = '';
  @Input() disabled: boolean = false;
  @Output('onClick') eventEmitterButtonClick = new EventEmitter<void>();

  onClick() {
    this.eventEmitterButtonClick.emit();
  }
}
