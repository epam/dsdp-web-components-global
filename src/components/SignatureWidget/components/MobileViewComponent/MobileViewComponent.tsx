import React from 'react';
import { makeStyles } from '@material-ui/core';
import Button, { ButtonVariants } from '#web-components/components/Button';
import Typography from '#web-components/components/Typography';
import { type SignatureWidgetProps } from '../../SignatureWidget';
import styles from './MobileViewComponent.styles';

type MobileViewComponentProps = Pick<
SignatureWidgetProps['mobile'], 'title' | 'description' | 'buttonText'> & {
  onClick: () => void;
};

const useStyles = makeStyles(styles, { name: 'MobileViewComponent' });

function MobileViewComponent({
  title, description, buttonText, onClick,
}: MobileViewComponentProps) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Typography variant="h4">{title}</Typography>
      <Typography variant="textSmallCompact" className={classes.description}>
        {description}
      </Typography>
      <Button
        variant={ButtonVariants.primary}
        size="large"
        onClick={onClick}
      >
        {buttonText}
      </Button>
    </div>
  );
}

export default MobileViewComponent;
