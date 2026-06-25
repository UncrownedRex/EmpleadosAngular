export interface Empleado {
  numEmpleado: number;
  nombre: string;
  correo: string;
  telefono: string;
  fechaNacimiento: string; // formato yyyy-mm-dd para el input type="date"
  sexo: 'Masculino' | 'Femenino';
}
