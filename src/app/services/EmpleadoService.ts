import axios from 'axios';
import { environment } from '../../environments/environment.development';
import Empleado from '../models/Empleado';

export default class EmpleadoService {
  async detailsPerfilEmpleado(): Promise<Empleado> {
    const request = 'api/Empleados/PerfilEmpleado';
    const url = environment.url + request;

    const token = localStorage.getItem('token');
    console.log('Token obtenido del localStorage:', token);
    if (!token) {
      throw new Error('No se encontró el token de autenticación.');
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return new Empleado(
      response.data.idEmpleado,
      response.data.apellido,
      response.data.oficio,
      response.data.salario,
      response.data.director
    );
  }

  async getEmpleados(): Promise<Array<Empleado>> {
    let request = 'api/Empleados/Subordinados';
    let url = environment.url + request;
    let empleados: Array<Empleado> = [];

    const token = localStorage.getItem('token');
    console.log('Token obtenido del localStorage:', token);
    if (!token) {
      throw new Error('No se encontró el token de autenticación.');
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.map(
      (emp: Empleado) =>
        new Empleado(emp.idEmpleado, emp.apellido, emp.oficio, emp.salario, emp.director)
    );
  }
}
