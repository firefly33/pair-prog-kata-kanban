import type { Config } from 'jest';

const config: Config = {
  rootDir: '.',
  clearMocks: true,
  moduleDirectories: [
    '<rootDir>/node_modules',
    '<rootDir>/src',
  ],
  moduleFileExtensions: ['js', 'json', 'ts'],
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: ['**/*.(t|j)s'],
  coveragePathIgnorePatterns: [
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
  ],
  testEnvironment: 'node',
  reporters: [
    'default',
    [
      'jest-junit',
      {
        outputDirectory: '<rootDir>/reports',
        outputName: 'node-test.xunit.xml',
      },
    ],
    [
      'jest-sonar',
      {
        outputDirectory: '<rootDir>/reports',
        outputName: 'node-test.sonar.xml',
      },
    ],
  ],
  coverageDirectory: '<rootDir>/reports',
  coverageReporters: [
    // 'text' to let GitLab grab coverage from stdout
    'text',
    // 'cobertura' to enable GitLab test coverage visualization
    ['cobertura', { file: 'cobertura-coverage.xml' }],
    // [OPTIONAL] only if using SonarQube
    // 'lcovonly' to enable SonarQube test coverage reporting
    ['lcovonly', { file: 'lcov.info' }],
  ],

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};

export default config;
