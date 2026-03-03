export interface EnvironmentProvider {
  production: boolean;
  title: string,
  baseUrls: { [key: string]: string }
  headers: { [key: string]: string }
}
