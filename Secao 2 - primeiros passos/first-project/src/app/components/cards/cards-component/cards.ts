import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  private name: string = "Antonio Sitoe";
  private num1 = 5;
 
  private  getFullPrice(): string{
    this.num1=5455454;
    return this.name + ' MT'
  }

}
