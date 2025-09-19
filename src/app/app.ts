import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = signal('PrvyProjekts');
}
export class App {
  description: string;

  constructor() {
    this.description = 'Quest Overflow';
  }
}
