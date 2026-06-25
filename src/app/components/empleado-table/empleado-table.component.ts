import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Empleado } from '../../models/empleado';
import { EmpleadoService } from '../../services/empleado.service';

@Component({
  selector: 'app-empleado-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empleado-table.component.html',
  styleUrls: ['./empleado-table.component.css']
})
export class EmpleadoTableComponent implements OnInit {

  @Output() editarEmpleado = new EventEmitter<Empleado>();

  empleados: Empleado[] = [];

  constructor(private empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.empleadoService.empleados$.subscribe(lista => {
      this.empleados = lista;
    });
  }

  onEditar(empleado: Empleado): void {
    this.editarEmpleado.emit(empleado);
  }

  onEliminar(numEmpleado: number): void {
    this.empleadoService.eliminarEmpleado(numEmpleado);
  }
}
