import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  root: {
    background: colors.pageElements.widgetRecallBlock.background,
    borderRadius: colors.pageElements.widgetRecallBlock.corner,
    padding: spacing(4),
    marginBottom: spacing(6),
  },
  description: {
    marginTop: spacing(2),
    marginBottom: spacing(4),
  },
});

export default styles;
