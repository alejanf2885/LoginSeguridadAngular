import axios from 'axios';
import { environment } from '../../environments/environment.development';
import UserLogin from '../models/UserLogin';
import Token from '../models/Token';
import { Injectable } from '@angular/core';

@Injectable()
export default class LoginService {
  async loginUser(user: UserLogin): Promise<Token> {
    let request = 'Auth/Login';
    let url = environment.url + request;
    const response = await axios.post(url, user);
    return new Token(response.data.response);
  }
}
