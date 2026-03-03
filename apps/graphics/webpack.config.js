const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withModuleFederation } = require('@nx/react/module-federation');

const baseConfig = {
  name: 'graphics',
  exposes: {
    './Module': './src/remote-entry.js',
  },
  shared: (pkg) => ({
    react: { singleton: true, requiredVersion: pkg?.dependencies?.react || 'auto' },
    'react-dom': { singleton: true, requiredVersion: pkg?.dependencies?.['react-dom'] || 'auto' },
  }),
};

module.exports = composePlugins(
  withNx(),
  withReact(),
  withModuleFederation(baseConfig)
);
