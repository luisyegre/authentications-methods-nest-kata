import { Body, Controller, Post } from '@nestjs/common';
import { LoginCredentialsDTO } from './login-credentials.dto';
import { AuthService } from './services/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService<LoginCredentialsDTO>) {}

  @Post('/login')
  async login(@Body() loginCredentials: LoginCredentialsDTO): Promise<string> {
    await this.authService.authenticate(loginCredentials);
    return 'usuario logeado';
  }
  @Post('/logout')
  async logout(): Promise<string> {
    await this.logout();
    return 'session ended';
  }
}
