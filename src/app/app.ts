import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DataBindingComponent} from './data-binding/data-binding.component';

@Component({
  selector: 'app-root',
  imports: [ DataBindingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DataBindingComponent');
}
