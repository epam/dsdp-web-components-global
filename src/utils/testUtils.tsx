import React, { ReactElement, ReactNode } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { createTheme, ThemeProvider } from '@material-ui/core';
import { PaletteOptions } from '@material-ui/core/styles/createPalette';

import { DRDPLight } from '#web-components/styles';

const theme = createTheme({
  palette: {} as PaletteOptions,
});

function AllTheProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={{
      ...theme,
      colors: DRDPLight.colors,
      borders: DRDPLight.borders,
      typography: { ...theme.typography, ...DRDPLight.typography },
      shadow: DRDPLight.shadow,
      flags: DRDPLight.flags,
      sizes: DRDPLight.sizes,
    }}
    >
      {children}
    </ThemeProvider>
  );
}

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
