import React, { useCallback } from 'react';
import { useTheme } from '@material-ui/core/styles';
import Box from '@material-ui/core/Box';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Button, { ButtonVariants } from '#web-components/components/Button';
import Divider from '#web-components/components/Divider';
import { ButtonComponent } from '#web-components/components/Form/types';
import Icon from '#web-components/assets/icons/cancel.svg?react';

import styles from './ButtonGroup.styles';

export interface ButtonGroupProps {
  buttons: ButtonComponent[],
  onClick: (actionCode: string) => void,
  inline?: boolean,
  i18n?: {
    t: (key?: string, options?: Record<string, string>) => string;
  };
}

const useStyles = makeStyles(styles, { name: 'ButtonGroup' });

export default function ButtonGroup({
  buttons, inline, onClick, i18n,
}:ButtonGroupProps) {
  const theme = useTheme();
  const classes = useStyles();

  const isCancelButton = (buttonTheme: string): boolean => buttonTheme === 'cancel';

  const getButtonVariant = (buttonTheme: string): ButtonVariants => {
    const variant = isCancelButton(buttonTheme) ? ButtonVariants.text : buttonTheme;
    return ButtonVariants[variant as keyof typeof ButtonVariants];
  };

  const handleClick = useCallback((actionCode) => () => {
    onClick(actionCode);
  }, [onClick]);

  return (
    <Box className={classes.root}>
      <Divider color={theme.colors.pageElements.profileCard.stroke} />
      <Box className={clsx(classes.buttonGroup, inline && classes.inline)}>
        {buttons.map((item) => (
          <Button
            key={item.key}
            variant={getButtonVariant(item.theme)}
            startIcon={isCancelButton(item.theme) && <Icon />}
            disableRipple={isCancelButton(item.theme)}
            className={classes.button}
            onClick={handleClick(item.actionCode)}
          >
            {i18n ? i18n.t(item.label) : item.label}
          </Button>
        ))}
      </Box>
    </Box>
  );
}
