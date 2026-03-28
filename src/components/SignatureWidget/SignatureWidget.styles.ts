import { createStyles, Theme } from '@material-ui/core';
import isInteger from 'lodash/isInteger';
import toNumber from 'lodash/toNumber';

import type { SignatureWidgetProps } from './SignatureWidget';

const styles = ({ spacing, colors, breakpoints }: Theme) => createStyles({
  button: {
    marginRight: spacing(3),
    marginBottom: spacing(4),

    [breakpoints.down('tabletL')]: {
      marginBottom: 0,
    },
  },
  frameContainer: (props: SignatureWidgetProps) => ({
    height: isInteger(toNumber(props.signWidgetHeight)) && !!toNumber(props.signWidgetHeight)
      ? toNumber(props.signWidgetHeight)
      : spacing(90),
    background: colors.base.whiteTransparent800,
  }),
  hide: {
    display: 'none',
  },
  buttonContainer: {
    marginTop: spacing(7),

    [breakpoints.down('tabletS')]: {
      marginTop: spacing(4),
      display: 'grid',
      gridRowGap: spacing(4),
    },
  },
  title: {
    margin: `${spacing(5)}px 0`,
    [breakpoints.down('tabletL')]: {
      margin: `${spacing(5)}px 0 -${spacing(4)}px`,
    },
  },
  modalContent: {
    marginTop: spacing(6),
  },
});

export default styles;
