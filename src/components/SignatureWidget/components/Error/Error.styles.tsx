import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  container: {
    marginBottom: spacing(5),
  },
  message: {
    color: colors.text.error,
    marginBottom: spacing(4),
  },
});

export default styles;
