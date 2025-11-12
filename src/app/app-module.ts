import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LoginComponent } from './components/login-component/login-component';
import { FormsModule } from '@angular/forms';
import LoginService from './services/LoginService';
import { HomeComponent } from './components/home-component/home-component';
import { PerfilEmpleadoComponent } from './components/perfil-empleado-component/perfil-empleado-component';
import EmpleadoService from './services/EmpleadoService';
import { MenuComponent } from './components/menu-component/menu-component';
import { SubordinadosComponent } from './components/subordinados-component/subordinados-component';
import { Lock, LogIn, LucideAngularModule, User } from 'lucide-angular';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    HomeComponent,
    PerfilEmpleadoComponent,
    MenuComponent,
    SubordinadosComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    LucideAngularModule.pick({User, Lock, LogIn})
  ],
  providers: [
    LoginService,
    EmpleadoService,
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
