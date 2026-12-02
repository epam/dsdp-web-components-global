import { createStyles } from '@material-ui/core';
import type { Theme } from '@material-ui/core/styles';

const styles = ({
  colors, spacing, borders, palette,
}: Theme) => createStyles({
  root: {
    paddingBottom: spacing(5) - 2,
    marginBottom: spacing(5),
  },
  box: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid',
    borderRadius: borders.radius3,
    borderColor: colors.base.blueTransparent300,
    marginTop: spacing(1),
    padding: spacing(4, 4, 4, 5),
  },
  cardItem: {
    display: 'flex',
    flexDirection: 'column',
    padding: spacing(3, 8, 5, 3),
    marginTop: spacing(2),
    borderRadius: borders.radius3,
    backgroundColor: colors.base.jetGrey50,
  },
  cardItemRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  removeButton: {
    display: 'flex',
    height: spacing(4),
    width: spacing(4),
    textAlign: 'center',
    placeContent: 'center',
    lineHeight: 0,
    padding: 0,
    borderRadius: borders.radius1,
    '& span': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  emptyState: {
    marginTop: spacing(2),
    padding: spacing(3),
    borderRadius: borders.radius3,
    backgroundColor: colors.base.jetGrey50,
  },
  actions: {
    marginTop: spacing(4),
  },
  addCardButton: {
    padding: spacing(1, 0),
    borderRadius: spacing(1),
    '& span': {
      display: 'flex',
      alignItems: 'center',
    },
  },
  errorText: {
    color: palette.error.main,
  },
});

export default styles;
