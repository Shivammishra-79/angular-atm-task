import { Component } from '@angular/core';
import { Atm } from './atm/atm';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Atm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}