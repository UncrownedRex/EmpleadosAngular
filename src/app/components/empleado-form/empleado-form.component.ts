import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../../models/empleado';
import { EmpleadoService } from '../../services/empleado.service';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleado-form.component.html',
  styleUrls: ['./empleado-form.component.css']
})
export class EmpleadoFormComponent implements OnChanges {

  // Si se recibe un empleado, el formulario entra en modo "edición"
  @Input() empleadoEditar: Empleado | null = null;
  @Output() formularioCancelado = new EventEmitter<void>();

  modoEdicion = false;

  empleado: Omit<Empleado, 'numEmpleado'> & { numEmpleado?: number } = {
    nombre: '',
    correo: '',
    telefono: '',
    fechaNacimiento: '',
    sexo: 'Masculino'
  };

  constructor(private empleadoService: EmpleadoService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['empleadoEditar']) {
      if (this.empleadoEditar) {
        this.modoEdicion = true;
        this.empleado = { ...this.empleadoEditar };
      } else {
        this.modoEdicion = false;
        this.resetFormulario();
      }
    }
  }

  guardar(): void {
    if (!this.empleado.nombre || !this.empleado.correo) {
      return;
    }

    if (this.modoEdicion && this.empleado.numEmpleado) {
      this.empleadoService.actualizarEmpleado(this.empleado as Empleado);
      this.formularioCancelado.emit();
    } else {
      this.empleadoService.agregarEmpleado(this.empleado);
    }

    this.resetFormulario();
  }

  cancelar(): void {
    this.resetFormulario();
    this.formularioCancelado.emit();
  }

  private resetFormulario(): void {
    this.modoEdicion = false;
    this.empleado = {
      nombre: '',
      correo: '',
      telefono: '',
      fechaNacimiento: '',
      sexo: 'Masculino'
    };
  }
}
