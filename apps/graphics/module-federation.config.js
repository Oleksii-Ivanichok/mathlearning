const { ModuleFederationConfig } = require('@nx/webpack');

const config = {
  name: 'graphics',
  exposes: {
    './Module': './src/remote-entry.js', // ✅ adjust this if the path is different
  },
  shared: {
    react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
  },
};

module.exports = config;
