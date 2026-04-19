import { Body, Controller, Post } from '@nestjs/common';
import { LoginCredentialsDTO } from './login-credentials.dto';
import { AuthService } from './services/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService<LoginCredentialsDTO>) {}

  @Post('/login')
  async login(@Body() loginCredentials: LoginCredentialsDTO) {
    return await this.authService.authenticate(loginCredentials);
  }
  @Post('/logout')
  async logout(): Promise<string> {
    await this.logout();
    return 'session ended';
  }
}
