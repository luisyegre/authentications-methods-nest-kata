import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginStrategy } from './login-servise-interface';
import { USER_REPOSITORY } from '../repository/user-repository-token';
import type { IUserRepository } from '../repository/interfaces/user-repository-interface';
import { LoginCredentialsDTO } from '../login-credentials.dto';

@Injectable()
export class PasswordStrategy implements LoginStrategy<LoginCredentialsDTO> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
  ) {}
  async validate({
    email,
    password,
  }: LoginCredentialsDTO): Promise<{ data: any; strategy: string }> {
    const user = await this.userRepo.findOne(email);
    if (user.password != password)
      throw new UnauthorizedException('Datos incorrectos');
    return {
      data: { user: { email: user.email } },
      strategy: 'SESSION',
    };
  }
}
