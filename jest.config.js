export default {
    testEnvironment: 'node',
    roots: ['<rootDir>/tests'],
    modulePaths: ['<rootDir>/src'],
    transform: {},
    moduleNameMapper: {
      '^@/(.*)\\.js$': '<rootDir>/src/$1'
    },
    extensionsToTreatAsEsm: ['.js']
  };