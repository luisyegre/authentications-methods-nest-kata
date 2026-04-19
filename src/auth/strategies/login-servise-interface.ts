export interface LoginStrategy<TCredentials> {
  validate(credentials: TCredentials): Promise<{ data: any; strategy: string }>;
}
