import { Component, signal } from '@angular/core';
import { CardButton } from './components/cards/card-button/card-button'
import { Cards } from './components/cards/cards-component/cards'
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CardButton, Cards],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('First Project');
}
