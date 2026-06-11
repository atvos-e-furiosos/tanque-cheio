import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.spec.ts', '**/tests/**/*.spec.ts', '**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  modulePathIgnorePatterns: ['<rootDir>/src/package.json'],
  collectCoverageFrom: ['src/**/*.ts', '!**/*.spec.ts', '!**/*.test.ts', '!**/node_modules/**'],
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          rootDir: '.',
          types: ['node', 'jest'],
          isolatedModules: true,
        },
        diagnostics: false,
      },
    ],
  },
  verbose: true,
  forceExit: true,
  clearMocks: true,
  coverageThreshold: {
    global: {
      branches: 70,
      lines: 80,
    },
  },
};

export default config;
