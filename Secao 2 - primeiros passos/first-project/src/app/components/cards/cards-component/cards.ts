import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  styleUrl: "./cards.css",
  templateUrl: './cards.html',
})
export class Cards {
  name: string = "Antonio Sitoe";
  isdisabled: boolean = false;

  enableInput() {
    if (this.isdisabled) this.isdisabled = false;
    else this.isdisabled = true
  }
  onKeyUp(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    console.log(input.value)
    this.name = input.value;
  }
}
