import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpleadoFormComponent } from './components/empleado-form/empleado-form.component';
import { EmpleadoTableComponent } from './components/empleado-table/empleado-table.component';
import { Empleado } from './models/empleado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EmpleadoFormComponent, EmpleadoTableComponent],
templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class App {
  title = 'Listado de Empleados Angular';

  empleadoSeleccionado: Empleado | null = null;

  onEditarEmpleado(empleado: Empleado): void {
    this.empleadoSeleccionado = empleado;
  }

  onFormularioCancelado(): void {
    this.empleadoSeleccionado = null;
  }
}
