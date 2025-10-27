// .eslintrc.cjs
module.exports = {
    root: true, // Ensures ESLint stops searching here
    env: {
      browser: true,
      es2021: true,
      node: true
    },
    extends: [
      'eslint:recommended',
      'plugin:react-hooks/recommended'
    ],
    plugins: ['react-refresh'],
    rules: {
      'react-refresh/only-export-components': 'warn'
    },
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true
      }
    }
  };