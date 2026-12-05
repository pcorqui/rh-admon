import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Empleado {
  id: number;
  nombre: string;
  puesto: string;
  departamento: string;
}

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal.component.html',
  styleUrl: './personal.component.css'
})
export class PersonalComponent {
  empleados: Empleado[] = [
    { id: 1, nombre: 'Ana García', puesto: 'Analista RRHH', departamento: 'Recursos Humanos' },
    { id: 2, nombre: 'Carlos López', puesto: 'Desarrollador', departamento: 'Sistemas' }
  ];

  // Modelo para el formulario
  empleadoForm: Empleado = { id: 0, nombre: '', puesto: '', departamento: '' };
  modoEdicion: boolean = false;

  guardarEmpleado(): void {
    if (!this.empleadoForm.nombre.trim() || !this.empleadoForm.puesto.trim()) {
      return;
    }

    if (this.modoEdicion) {
      const index = this.empleados.findIndex(e => e.id === this.empleadoForm.id);
      if (index !== -1) {
        this.empleados[index] = { ...this.empleadoForm };
      }
      this.modoEdicion = false;
    } else {
      const nuevoId = this.empleados.length > 0
        ? Math.max(...this.empleados.map(e => e.id)) + 1
        : 1;
      this.empleados.push({ ...this.empleadoForm, id: nuevoId });
    }

    this.limpiarFormulario();
  }

  editarEmpleado(empleado: Empleado): void {
    this.empleadoForm = { ...empleado };
    this.modoEdicion = true;
  }

  eliminarEmpleado(id: number): void {
    this.empleados = this.empleados.filter(e => e.id !== id);
    if (this.modoEdicion && this.empleadoForm.id === id) {
      this.limpiarFormulario();
    }
  }

  limpiarFormulario(): void {
    this.empleadoForm = { id: 0, nombre: '', puesto: '', departamento: '' };
    this.modoEdicion = false;
  }
}
