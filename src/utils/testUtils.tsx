import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { createMuiTheme, ThemeProvider } from '@material-ui/core';
import { PaletteOptions } from '@material-ui/core/styles/createPalette';
import { themeMock } from '../mocks';

const theme = createMuiTheme({
  palette: {} as PaletteOptions,
});

const AllTheProviders = ({ children }) => {
  return (
    <ThemeProvider theme={{
      ...theme,
      colors: themeMock.colors,
      borders: themeMock.borders,
      flags: themeMock.flags,
      typography: themeMock.typography,
      shadow: themeMock.shadow,
    }}
    >
      {children}
    </ThemeProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
