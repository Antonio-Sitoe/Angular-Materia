import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-card-button',
  imports: [],
  templateUrl: './card-button.html',
  encapsulation: ViewEncapsulation.Emulated
})

export class CardButton {
  protected start: string = ''
  inputText: string = ''
}
