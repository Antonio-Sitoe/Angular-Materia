import { Component, signal } from '@angular/core';
import { Button } from './components/button/button';
import { Card } from './components/card/card';

@Component({
  selector: 'app-root',
  imports: [Button, Card],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-project');

  onClick() {
    console.log('clicked');
  }
}
