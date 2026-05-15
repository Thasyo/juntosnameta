/** @type {import('jest').Config} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/tests'],
    testMatch: ['**/*.test.ts'],
    transformIgnorePatterns: [
        '/node_modules/(?!(uuid)/)'
    ],
    globals: {
        'ts-jest': {
            tsconfig: {
                strict: true,
                esModuleInterop: true,
                skipLibCheck: true,
                module: 'commonjs',
                target: 'es2020',
                moduleResolution: 'node',
                isolatedModules: true,
            }
        }
    }
};