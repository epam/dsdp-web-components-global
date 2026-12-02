import { join, dirname } from "path"
import { createRequire } from "module"

const require = createRequire(import.meta.url)

function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, 'package.json')))
}

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": ['@storybook/addon-themes'],
  "framework": {
    "name": getAbsolutePath('@storybook/react-vite'),
    "options": {}
  },
  staticDirs: [
    { from: '../../web-components/src/styles/themes/DRDPLight/fonts', to: '/fonts' },
  ],
  async viteFinal(cfg) {
    cfg.optimizeDeps = cfg.optimizeDeps || {};
    cfg.optimizeDeps.include = [
      ...(cfg.optimizeDeps.include || []),
      'acorn',
    ];
    cfg.css = cfg.css || {};
    cfg.css.lightningcss = { errorRecovery: true };
    cfg.css.preprocessorOptions = cfg.css.preprocessorOptions || {};
    cfg.css.preprocessorOptions.scss = {
      ...(cfg.css.preprocessorOptions.scss || {}),
      // Reduce Sass noise from third-party deps (Bootstrap 4)
      quietDeps: true,
      silenceDeprecations: [
        'import',
        'global-builtin',
        'color-functions',
        'abs-percent',
        'mixed-decls',
      ],
    };

    // #web-components, #web-components-regional and #shared come from tsconfig paths
    cfg.resolve = cfg.resolve || {};
    cfg.resolve.tsconfigPaths = true;

    return cfg;
  }
};
export default config;
