import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { AuthController } from './auth.controller';
import { MemUserRepository } from './repository/mem-user-reposity';
import { USER_REPOSITORY } from './repository/user-repository-token';
import { LOGIN_STRATEGY } from './strategies/login-service-token';
// import { PasswordStrategy } from './strategies/password.strategy';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  controllers: [AuthController],
  imports: [
    JwtModule.register({
      secret: 'super-secret',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: MemUserRepository,
    },
    {
      provide: LOGIN_STRATEGY,
      useClass: JwtStrategy,
    },
    AuthService,
  ],
})
export class AuthModule {}
