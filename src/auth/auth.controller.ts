import { Body, Controller, Inject, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginCredentialsDTO } from './login-credentials.dto';
// import { IUserRepository } from './repository/interfaces/user-repository-interface';
import { MemUserRepository } from './repository/mem-user-reposity';
import { USER_REPOSITORY } from './repository/user-repository-token';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: MemUserRepository,
  ) {}
  //Authenticacion de usuario y contrasena
  // Menos segura.
  @Post('/login')
  async login(@Body() loginCredentials: LoginCredentialsDTO): Promise<string> {
    const { email, password } = loginCredentials;
    const user = await this.userRepository.findOne(email);
    console.log(user);
    return 'Usuario Logeado';
  }
  logout(): string {
    return 'session ended';
  }
}
