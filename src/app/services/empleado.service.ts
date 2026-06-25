import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  // Datos de ejemplo iniciales (puedes dejar el arreglo vacío si lo prefieres: [])
  private empleados: Empleado[] = [
    {
      numEmpleado: 1,
      nombre: 'Eduardo Contreras',
      correo: 'eduardo@gmail.com',
      telefono: '4778374651',
      fechaNacimiento: '2000-03-12',
      sexo: 'Masculino'
    },
    {
      numEmpleado: 2,
      nombre: 'Ana Torres',
      correo: 'ana@gmail.com',
      telefono: '4770936150',
      fechaNacimiento: '2003-02-10',
      sexo: 'Femenino'
    }
  ];

  private empleadosSubject = new BehaviorSubject<Empleado[]>(this.empleados);
  empleados$ = this.empleadosSubject.asObservable();

  private siguienteNumero = 3;

  getEmpleados(): Empleado[] {
    return this.empleados;
  }

  agregarEmpleado(empleado: Omit<Empleado, 'numEmpleado'>): void {
    const nuevoEmpleado: Empleado = {
      ...empleado,
      numEmpleado: this.siguienteNumero++
    };
    this.empleados = [...this.empleados, nuevoEmpleado];
    this.empleadosSubject.next(this.empleados);
  }

  actualizarEmpleado(empleadoActualizado: Empleado): void {
    this.empleados = this.empleados.map(emp =>
      emp.numEmpleado === empleadoActualizado.numEmpleado ? empleadoActualizado : emp
    );
    this.empleadosSubject.next(this.empleados);
  }

  eliminarEmpleado(numEmpleado: number): void {
    this.empleados = this.empleados.filter(emp => emp.numEmpleado !== numEmpleado);
    this.empleadosSubject.next(this.empleados);
  }
}
