import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { AuthController } from './auth.controller';
import { MemUserRepository } from './repository/mem-user-reposity';
import { USER_REPOSITORY } from './repository/user-repository-token';
import { LOGIN_STRATEGY } from './strategies/login-service-token';
import { PasswordStrategy } from './strategies/password.strategy';

@Module({
  controllers: [AuthController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: MemUserRepository,
    },
    {
      provide: LOGIN_STRATEGY,
      useClass: PasswordStrategy,
    },
    AuthService,
  ],
})
export class AuthModule {}
