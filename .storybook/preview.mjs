import { withThemeFromJSXProvider } from '@storybook/addon-themes';
import { CssBaseline, ThemeProvider } from '@material-ui/core';

// .storybook is outside tsconfig "include", so path aliases don't apply here
import { DRDPLight } from '../../web-components/src/styles/themes';
import createBreakpoints from '../../web-components/src/styles/createBreakpoints';
import { createMuiTheme } from '../../web-components/src/exports/theme';

const breakpoints = createBreakpoints({
  values: {
    xs: 0,
    mobile: 320,
    tabletS: 632,
    tabletL: 960,
    desktopS: 1260,
    desktopL: 1548,
    desktopMax: 1842,
  },
});

const DRDPLightTheme = {
  themeName: 'DRDPLight',
  typography: DRDPLight.typography,
  breakpoints,
  palette: {
    background: {
      default: DRDPLight.colors.layout.backgroundPrimary,
    },
    text: {
      primary: DRDPLight.colors.text.primary,
    },
  },
  colors: DRDPLight.colors,
  borders: DRDPLight.borders,
  shadow: DRDPLight.shadow,
  flags: DRDPLight.flags,
  sizes: DRDPLight.sizes,
  spacing: (number) => number * 6,
  overrides: {
    MuiCssBaseline: {
      '@global': {
        // Fonts are served from /fonts via staticDirs in main.mjs
        '@font-face': DRDPLight.fonts.map((font) => ({
          fontFamily: font.fontFamily,
          fontStyle: font.fontStyle,
          fontWeight: font.fontWeight,
          src: `url('fonts/${font.fontName}') format('${font.fontFormat}')`,
        })),
      },
    },
    MuiPaper: {
      elevation4: {
        boxShadow: 'none',
      },
    },
  },
};

export const decorators = [withThemeFromJSXProvider({
  themes: {
    DRDPLight: createMuiTheme(DRDPLightTheme),
  },
  defaultTheme: 'DRDPLight',
  Provider: ThemeProvider,
  GlobalStyles: CssBaseline,
})];
