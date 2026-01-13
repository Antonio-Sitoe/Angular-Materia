import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})

export class CardComponent {
  @Input() planPrice: number = 0

  private _planType: string = ''

  @Input("planType") set planType(value: string){
    this._planType = value.toUpperCase()
  }
  
  get planType(): string {
    return this._planType
  }

}
