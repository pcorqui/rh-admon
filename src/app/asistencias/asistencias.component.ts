import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpleadosService, Empleado } from '../services/empleados.service';

export interface RegistroAsistencia {
  empleadoId: number;
  nombre: string;
  departamento: string;
  fecha: string;
  estatus: 'Presente' | 'Retardo' | 'Falta' | 'Sin registrar';
  horaEntrada: string;
}

@Component({
  selector: 'app-asistencias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencias.component.html',
  styleUrl: './asistencias.component.css'
})
export class AsistenciasComponent implements OnInit {
  private empleadosService = inject(EmpleadosService);

  fechaSeleccionada: string = new Date().toISOString().split('T')[0];
  registros: RegistroAsistencia[] = [];
  historialGuardado: RegistroAsistencia[] = [];

  ngOnInit(): void {
    this.cargarListaDelDia();
  }

  cargarListaDelDia(): void {
    const empleados = this.empleadosService.obtenerEmpleados();

    this.registros = empleados.map(emp => {
      // Busca si ya existe un registro guardado para ese empleado en esa fecha
      const existente = this.historialGuardado.find(
        h => h.empleadoId === emp.id && h.fecha === this.fechaSeleccionada
      );

      if (existente) {
        return { ...existente };
      }

      return {
        empleadoId: emp.id,
        nombre: emp.nombre,
        departamento: emp.departamento,
        fecha: this.fechaSeleccionada,
        estatus: 'Sin registrar',
        horaEntrada: ''
      };
    });
  }

  marcarEstatus(registro: RegistroAsistencia, estatus: 'Presente' | 'Retardo' | 'Falta'): void {
    registro.estatus = estatus;

    if (estatus === 'Presente' || estatus === 'Retardo') {
      if (!registro.horaEntrada) {
        const ahora = new Date();
        registro.horaEntrada = ahora.toTimeString().slice(0, 5); // Formato HH:MM
      }
    } else {
      registro.horaEntrada = '';
    }
  }

  guardarAsistencias(): void {
    // Elimina registros previos de esa fecha y guarda los actuales
    this.historialGuardado = this.historialGuardado.filter(
      h => h.fecha !== this.fechaSeleccionada
    );

    const validos = this.registros.filter(r => r.estatus !== 'Sin registrar');
    this.historialGuardado.push(...validos.map(r => ({ ...r })));

    alert(`Asistencias del ${this.fechaSeleccionada} guardadas correctamente.`);
  }
}
