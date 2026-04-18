import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  makeLogin(
    @Body('email') email: string,
    @Body('password') password: string,
  ): string {
    console.log({ email, password });
    return 'Usuario Logeado';
  }
}
