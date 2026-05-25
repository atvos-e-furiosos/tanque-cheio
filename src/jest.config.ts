import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  clearMocks: true,
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
      tsconfig: {
        types: ['node', 'jest'],
        isolatedModules: true,
      },
      },
    ],
  },
};

export default config;
