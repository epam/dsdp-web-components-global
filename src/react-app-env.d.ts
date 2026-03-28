/// <reference types="react-scripts" />

import {
  ThemeBorders, ThemeColors, ThemeFlags, ThemeShadow,
} from 'types/theme';

declare module '*.woff2';
declare module '*.ttf';
declare module '*.svg';
declare module '*.png';

declare module '@material-ui/core/styles' {
  interface Theme {
    colors: ThemeColors,
    borders: ThemeBorders,
    shadow: ThemeShadow,
    flags: ThemeFlags,
  }
  interface ThemeOptions {
    colors?: Partial<ThemeColors>,
    borders?: ThemeBorders,
    shadow?: ThemeShadow,
    flags?: ThemeFlags,
  }
}

declare module '@material-ui/core/styles/createBreakpoints' {
  interface BreakpointOverrides {
    // xs: false; // removes the `xs` breakpoint
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true;
    tabletS: true;
    tabletL: true;
    desktopS: true;
    desktopL: true;
    desktopMax: true;
  }
}
