import { Injectable } from '@nestjs/common';
import { User } from '../entity/user.entity';
import { IUserRepository } from './interfaces/user-repository-interface';

@Injectable()
export class MemUserRepository implements IUserRepository {
  private users: User[] = [
    new User('luis@email.com', '123456'),
    new User('hector@email.com', '321456'),
    new User('barbara@email.com', '123456'),
    new User('brian@email.com', '321456'),
  ];

  create(email: string, password: string): Promise<User> {
    const newUser = new User(email, password);
    return new Promise((resolve) => {
      this.users.push(newUser);
      return resolve(newUser);
    });
  }

  findOne(email: string): Promise<User> {
    return new Promise((resolve, reject) => {
      const user = this.users.find((user: User) => user.email == email);
      if (!user) return reject(new Error('Usuario no encontrado'));
      return resolve(user);
    });
  }
}
