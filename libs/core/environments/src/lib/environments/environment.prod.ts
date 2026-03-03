import { EnvironmentProvider } from '../environment.model';

export const environment: EnvironmentProvider = {
  production: false,
  title: 'MathLearning',
  baseUrls: {
    account: '/api/account',
    school: '/api/school',
    tasks: '/api/tasks'
  },
  headers: {
    token: 'AUTH-TOKEN',
    profileId: 'PROFILE-ID'
  }
};
