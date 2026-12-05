import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  id: string;
  titulo: string;
  icono: string;
  ruta: string;
}

@Component({
  selector: 'app-menu-iconos',
  imports: [CommonModule, RouterModule],
  templateUrl: './menu-iconos.component.html',
  styleUrl: './menu-iconos.component.css'
})
export class MenuIconosComponent {
  opcionSeleccionada: string = 'personal';

  menuItems: MenuItem[] = [
    { id: 'personal', titulo: 'Personal', icono: '👤', ruta: '/personal' },
    { id: 'asistencias', titulo: 'Asistencias', icono: '📅', ruta: '/asistencias' },
    { id: 'justificaciones', titulo: 'Justificaciones', icono: '📄', ruta: '/justificaciones' },
    { id: 'configuracion', titulo: 'Configuración', icono: '⚙️', ruta: '/configuracion' }
  ];

  seleccionarOpcion(id: string): void {
    this.opcionSeleccionada = id;
    console.log('Navegando a:', id);
  }
}
