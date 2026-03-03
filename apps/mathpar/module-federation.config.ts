import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'mathpar',
  exposes: {
    './Routes': 'apps/mathpar/src/app/remote-entry/entry.routes.ts',
  },
};

export default config;
