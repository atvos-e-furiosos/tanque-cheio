import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  cacheDirectory: '<rootDir>/.jest-cache',
  testMatch: ['**/__tests__/**/*.spec.ts', '**/tests/**/*.spec.ts', '**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  modulePathIgnorePatterns: ['<rootDir>/package.json'],
  collectCoverageFrom: ['services/**/*.ts', '!**/*.spec.ts', '!**/*.test.ts', '!**/* 2.ts'],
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
  clearMocks: true,
  coverageThreshold: {
    global: {
      branches: 70,
      lines: 80,
    },
  },
};

export default config;
