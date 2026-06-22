import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.spec.ts', '**/tests/**/*.spec.ts', '**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverageFrom: [
    'src/services/**/*.ts',
    '!**/*.spec.ts',
    '!**/*.test.ts',
    '!**/* 2.ts',
    '!**/node_modules/**',
  ],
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
      statements: 80,
      lines: 80,
    },
  },
};

export default config;
