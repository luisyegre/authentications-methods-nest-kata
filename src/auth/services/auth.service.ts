import { Inject, Injectable } from '@nestjs/common';
import type { LoginStrategy } from '../strategies/login-servise-interface';
import { LOGIN_STRATEGY } from '../strategies/login-service-token';

@Injectable()
export class AuthService<TCredentials> {
  constructor(
    @Inject(LOGIN_STRATEGY)
    private readonly loginStrategy: LoginStrategy<TCredentials>,
  ) {}
  async authenticate(credentials: TCredentials) {
    return this.loginStrategy.validate(credentials);
  }
}
