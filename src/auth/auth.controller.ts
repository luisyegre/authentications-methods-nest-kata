import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginCredentialsDTO } from './login-credentials.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  makeLogin(@Body() loginCredentials: LoginCredentialsDTO): string {
    console.log({
      email: loginCredentials.email,
      password: loginCredentials.password,
    });
    return 'Usuario Logeado';
  }
}
