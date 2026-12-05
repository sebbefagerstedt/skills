export default {
  extends: ['@commitlint/config-conventional'],
  rules: { 'scope-enum': [2, 'always', ['orders', 'db', 'api', 'deps']] },
};
