export const themeMock = {
  colors: {
    pageElements: {
      flyOutNotifications: {
        corner: 4,
        title: '#000',
        dropdownMenuShadow: 'none',
      },
    },
  },
  borders: {},
  typography: {
    textTiny: {},
    accentSmall: {},
    textSmall: {},
    textRegular: {},
  },
  shadow: {},
  flags: {},
};

export const i18nMock = {
  t: (key: string) => key,
  language: 'en',
  options: { nsSeparator: ':' },
  getResourceBundle: () => ({}),
  getFixedT: () => (key: string) => key,
} as any;
