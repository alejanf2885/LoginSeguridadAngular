import { Component } from '@angular/core';
import UserLogin from '../../models/UserLogin';
import LoginService from '../../services/LoginService';
import { Router } from '@angular/router';
import { User, Lock, LogIn } from 'lucide-angular';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  public user: UserLogin = {
    userName: '',
    password: '',
  };
  public ErrorMessage: string = '';

  readonly UserIcon = User;
  readonly LockIcon = Lock;
  readonly LogInIcon = LogIn;

  constructor(private _serviceLogin: LoginService, private router: Router) {}

  onSubmitLogin(): void {
    this._serviceLogin.loginUser(this.user).then((resolve) => {
   
      let token = resolve.token;
      
      localStorage.setItem('token', token);
      this.router.navigate(['/home']);
    }).catch((error) => {
      this.ErrorMessage = 'Error al iniciar sesión. Por favor, verifica tus credenciales.';
    });
   
  }
}
