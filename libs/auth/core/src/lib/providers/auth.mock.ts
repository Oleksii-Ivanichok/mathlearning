import { Account, Registration, Token } from '../models/auth.model';

export const mockToken: Token = {
  expirationDate: new Date(),
  token: 'string'
};

export const mockAccount: Account = {
  accountId: 1,
  creationDate: new Date,
  email: 'example@example.com',
  fullName: 'Іван Іванович Іванов',
}

export const mockRegistration: Registration = {
  ...mockAccount,
  authentication: mockToken
}
