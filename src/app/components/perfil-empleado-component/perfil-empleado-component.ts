import { Component, OnInit } from '@angular/core';
import Empleado from '../../models/Empleado';
import EmpleadoService from '../../services/EmpleadoService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil-empleado',
  standalone: false,
  templateUrl: './perfil-empleado-component.html',
  styleUrl: './perfil-empleado-component.css',
})
export class PerfilEmpleadoComponent implements OnInit {

  public empleado!: Empleado;

  constructor(private _serviceEmpleado: EmpleadoService, private router: Router) { }

  ngOnInit(): void {
   
    this._serviceEmpleado.detailsPerfilEmpleado().then((resolve) => {
      this.empleado = resolve;
    }).catch((error) => {
      console.error('Error al obtener los detalles del empleado:', error);
      this.router.navigate(['/login']);
    });
   
  }

}
