import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
})
export class Card {
  @Input() title: string = '';
  @Input() content: string = '';
  @Input() imageUrl: string = '';
  @Input() class: string = '';
  @Input() showImage: boolean = true;
  @Input({ required: true, alias: 'planType' }) planType: string = '';
  @Input({ required: true, alias: 'planPrice' }) planPrice: number = 0;
}
