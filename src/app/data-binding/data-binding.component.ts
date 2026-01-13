import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  templateUrl: './data-binding.component.html',
  styleUrls: ['./data-binding.component.css'],
  imports: [
    FormsModule
  ]
})
export class DataBindingComponent {
  // Two-way binding
  name: string = 'Sarah';
  email: string = 'sara@gmail.com';

  // Image binding
  imageUrl: string = 'https://www.developpez.net/forums/attachments/p563745d1/a/a/a';

  // Attribute binding (size)
  imgWidth: number = 650;
  imgHeight: number = 180;

  // Hide/Show image
  hideImage: boolean = false;

  // Toggle background color for result box
  isSpecial: boolean = true; // true => blue like screenshot

  toggleColor(): void {
    this.isSpecial = !this.isSpecial;
  }

  logInput(): void {
    console.log('Name:', this.name);
    console.log('Email:', this.email);
  }
}


