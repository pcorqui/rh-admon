import { Injectable } from '@angular/core';

export interface Empleado {
  id: number;
  nombre: string;
  puesto: string;
  departamento: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmpleadosService {
  private empleados: Empleado[] = [
    { id: 1, nombre: 'Ana García', puesto: 'Analista RRHH', departamento: 'Recursos Humanos' },
    { id: 2, nombre: 'Carlos López', puesto: 'Desarrollador', departamento: 'Sistemas' },
    { id: 3, nombre: 'María Rodríguez', puesto: 'Contadora', departamento: 'Finanzas' }
  ];

  obtenerEmpleados(): Empleado[] {
    return this.empleados;
  }

  agregarEmpleado(emp: Omit<Empleado, 'id'>): void {
    const nuevoId = this.empleados.length > 0
      ? Math.max(...this.empleados.map(e => e.id)) + 1
      : 1;
    this.empleados.push({ ...emp, id: nuevoId });
  }

  actualizarEmpleado(empleadoEditado: Empleado): void {
    const index = this.empleados.findIndex(e => e.id === empleadoEditado.id);
    if (index !== -1) {
      this.empleados[index] = { ...empleadoEditado };
    }
  }

  eliminarEmpleado(id: number): void {
    this.empleados = this.empleados.filter(e => e.id !== id);
  }
}
