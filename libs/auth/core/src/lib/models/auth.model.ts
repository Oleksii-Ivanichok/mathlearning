export interface Credential {
  email: string;
  password: string;
  fullName?: string;
}

export interface Token {
  expirationDate: Date;
  token: string;
}

export interface Account {
  accountId: number;
  creationDate: Date;
  email: string;
  fullName: string;
}

export interface Registration extends Account {
  authentication: Token;
}

export interface AuthState {
  token: string | null | undefined;
  account: Account | null | undefined
}
