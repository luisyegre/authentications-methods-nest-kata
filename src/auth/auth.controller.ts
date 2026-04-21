import { Body, Controller, Post, Session } from '@nestjs/common';
import { LoginCredentialsDTO } from './login-credentials.dto';
import { AuthService } from './services/auth.service';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService<LoginCredentialsDTO>,
    private readonly jwtService: JwtService,
  ) {}

  @Post('/login')
  async login(
    @Body() loginCredentials: LoginCredentialsDTO,
    @Session() session: Record<string, any>,
  ) {
    let token = '';
    const result = await this.authService.authenticate(loginCredentials);
    switch (result.strategy) {
      case 'SESSION':
        session.data = result.data;
        break;
      case 'JWT':
        token = await this.jwtService.signAsync(result.data);
        break;
    }
    return { ...result, token };
  }
  @Post('/logout')
  async logout(): Promise<string> {
    await this.logout();
    return 'session ended';
  }
}
