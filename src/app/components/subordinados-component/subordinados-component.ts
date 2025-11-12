import { Component, OnInit } from '@angular/core';
import Empleado from '../../models/Empleado';
import EmpleadoService from '../../services/EmpleadoService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subordinados-component',
  standalone: false,
  templateUrl: './subordinados-component.html',
  styleUrl: './subordinados-component.css',
})
export class SubordinadosComponent implements OnInit{

  public subordinados! : Array<Empleado>;

  constructor(private _serviceEmpleado: EmpleadoService, private router: Router) {}


  ngOnInit(): void {
    this._serviceEmpleado.getEmpleados().then((resolve) => {
      this.subordinados = resolve;
    }).catch((error) => {
        this.router.navigate(['/']);
    });
      
    
  }
}
