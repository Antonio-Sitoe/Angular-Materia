import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {
  cardPlanType = 'Simples'
  cardPlanValue = 1000

  handlePlanType(value: string){
    this.cardPlanType  = value
  }

}
