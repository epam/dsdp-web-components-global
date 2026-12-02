import { vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { themeMock } from './mocks';

vi.spyOn(global.console, 'warn').mockImplementation(() => vi.fn());
vi.spyOn(global.console, 'error').mockImplementation(() => vi.fn());

// Prevent third-party libs from making real XHR calls in happy-dom.
// Without this, happy-dom fires real HTTP requests that fail with ECONNREFUSED noise
// on stderr — bypassing the console.error spy above.
class NoopXHR extends EventTarget {
  static UNSENT = 0;

  static OPENED = 1;

  static HEADERS_RECEIVED = 2;

  static LOADING = 3;

  static DONE = 4;

  readyState = 0;

  status = 0;

  statusText = '';

  response = null;

  responseText = '';

  responseType = '';

  responseURL = '';

  withCredentials = false;

  timeout = 0;

  upload = new EventTarget();

  open() { this.readyState = 1; }

  send() {}

  abort() {}

  setRequestHeader() {}

  getResponseHeader() { return null; }

  getAllResponseHeaders() { return ''; }

  overrideMimeType() {}
}
vi.stubGlobal('XMLHttpRequest', NoopXHR);

// React dev mode re-throws errors through a fake DOM event so error boundaries work.
// Calling preventDefault() marks the event as handled and keeps it out of stderr.
window.addEventListener('error', (event) => { event.preventDefault(); });

// Not implemented by the DOM environment — stub it to avoid console noise
window.scrollTo = () => {};

vi.mock('@material-ui/core/styles', async (importOriginal) => {
  const styles = await importOriginal() as typeof import('@material-ui/core/styles');

  return {
    ...styles,
    makeStyles: (func: any) => {
      const baseTheme = styles.createTheme();
      const theme = styles.createTheme({
        ...baseTheme,
        colors: themeMock.colors,
        borders: themeMock.borders,
        typography: {
          ...baseTheme.typography,
          ...(themeMock.typography as any),
        },
        shadow: themeMock.shadow,
        flags: themeMock.flags,
      } as any);
      return styles.makeStyles(func.bind(null, theme));
    },
  };
});

vi.mock('#web-components/components/Stepper', () => {
  // eslint-disable-next-line global-require
  const React = require('react');
  return {
    __esModule: true,
    default: ({ steps }: any) => React.createElement('div', null,
      steps.map((step: any) => React.createElement('div', { key: step.label },
        React.createElement('div', null, step.label),
        React.createElement('div', null, step.content)))),
  };
});
