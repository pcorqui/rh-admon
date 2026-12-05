import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuIconosComponent } from './menu-iconos/menu-iconos.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuIconosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rh-admon';
}
