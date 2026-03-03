import { EnvironmentProvider } from '../environment.model';

export const environment: EnvironmentProvider = {
  production: false,
  title: 'MathLearning',
  baseUrls: {
    account: '/api/account',
    school: '/api/school',
    tasks: '/api/tasks',
    mathpar: '/api/mathpar',
    servlet: '/api/servlet',
    files: '/api/files'
  },
  headers: {
    token: 'AUTH-TOKEN',
    profileId: 'PROFILE-ID'
  }
};
