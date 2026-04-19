import { LoginCredentialsDTO } from '../login-credentials.dto';

export interface IAuthService {
  login(credentials: LoginCredentialsDTO): string;
  logout(): string;
}
