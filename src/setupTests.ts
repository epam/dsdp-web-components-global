import { configure } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import '@testing-library/jest-dom/extend-expect';
import { themeMock } from './mocks';

configure({ adapter: new Adapter() });

jest.spyOn(global.console, 'warn').mockImplementation(() => jest.fn());

jest.mock('@material-ui/core/styles', () => {
    const styles = jest.requireActual('@material-ui/core/styles');

    const createMuiTheme = jest.requireActual(
      '@material-ui/core/styles/createMuiTheme',
    ).default;

    return {
      ...styles,
      makeStyles: (func: { bind: (arg0: null, arg1: any) => any; }) => {
        const theme = createMuiTheme({
          colors: themeMock.colors,
          borders: themeMock.borders,
          typography: themeMock.typography,
          shadow: themeMock.shadow,
          flags: themeMock.flags,
        });
        return styles.makeStyles(func.bind(null, theme));
      },
      useMediaQuery: jest.fn()
    };
});
jest.mock('@material-ui/core', () => {
    const muiCore = jest.requireActual('@material-ui/core');
    return {
      ...muiCore,
      useMediaQuery: jest.fn()
    };
});
