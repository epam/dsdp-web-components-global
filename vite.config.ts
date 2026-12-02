import { coverageConfigDefaults, defineConfig } from 'vitest/config';

import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [react(), svgr()],
  define: {
    global: 'window',
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/setupTests.ts',
    server: {
      deps: {
        inline: [
          'reapop',
          'react-transition-group',
          '@material-ui/core/styles',
          '@material-ui/core',
        ],
      },
    },
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        '**/build/**',
        '**/mocks/**',
        '**/__mocks__/**',
        'src/types/**/*.ts',
        '**/components/**/index.ts',
        '**/*.styles.ts',
        '**/storybook/**',
        '*.stories.tsx',
        ...coverageConfigDefaults.exclude,
      ],
      reporter: ['lcovonly', 'text-summary'],
    },
  },
  resolve: {
    tsconfigPaths: true,
    // This is still important for monorepos
    dedupe: ['react', 'react-dom'],
  },
  css: {
    lightningcss: {
      errorRecovery: true,
    },
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'mixed-decls', 'abs-percent'],
      },
    },
  },
});
