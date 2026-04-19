import { Inject, Injectable } from '@nestjs/common';
import type { LoginStrategy } from '../strategies/login-servise-interface';
import { LoginCredentialsDTO } from '../login-credentials.dto';
// import { USER_REPOSITORY } from '../repository/user-repository-token';
// import type { IUserRepository } from '../repository/interfaces/user-repository-interface';
import { LOGIN_STRATEGY } from '../strategies/login-service-token';

@Injectable()
export class AuthService<TCredentials> {
  constructor(
    // @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(LOGIN_STRATEGY)
    private readonly loginStrategy: LoginStrategy<TCredentials>,
  ) {}
  async authenticate(credentials: TCredentials) {
    return this.loginStrategy.validate(credentials);
  }
  // }
  // async logout(): Promise<string> {
  //   return new Promise((resolve) => resolve('logout'));
  // }
}
