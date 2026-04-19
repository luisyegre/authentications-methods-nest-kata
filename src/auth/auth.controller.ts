import { Body, Controller, Post, Session } from '@nestjs/common';
import { LoginCredentialsDTO } from './login-credentials.dto';
import { AuthService } from './services/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService<LoginCredentialsDTO>) {}

  @Post('/login')
  async login(
    @Body() loginCredentials: LoginCredentialsDTO,
    @Session() session: Record<string, any>,
  ) {
    const result = await this.authService.authenticate(loginCredentials);
    session.data = result.data;
    console.table(session);
    return result;
  }
  @Post('/logout')
  async logout(): Promise<string> {
    await this.logout();
    return 'session ended';
  }
}
