import { User } from '../../entity/user.entity';

export interface IUserRepository {
  findOne(email: string): Promise<User>;
  create(email: string, password: string): Promise<User>;
}
