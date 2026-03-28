import { withStyles, withWidth } from '@material-ui/core';
import withMediaQuery from '#web-components/hoc/withMediaQuery';
import SignatureWidget from './SignatureWidget';
import styles from './SignatureWidget.styles';

export default withMediaQuery(withWidth()(withStyles(styles)(SignatureWidget)));
