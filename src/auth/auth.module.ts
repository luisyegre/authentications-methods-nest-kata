import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MemUserRepository } from './repository/mem-user-reposity';
import { USER_REPOSITORY } from './repository/user-repository-token';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: USER_REPOSITORY,
      useClass: MemUserRepository,
    },
  ],
})
export class AuthModule {}
