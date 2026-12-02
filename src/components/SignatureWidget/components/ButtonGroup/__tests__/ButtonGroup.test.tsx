import React from 'react';
import {
  describe, expect, it, vi,
} from 'vitest';
import { ButtonComponent } from '#web-components/components/Form/types';
import { render, screen, fireEvent } from '#web-components-regional/utils/testUtils';
import ButtonGroup from '../ButtonGroup';

describe('ButtonGroup', () => {
  const buttons = [
    {
      type: 'button', label: 'Submit', key: 'submit', theme: 'primary', actionCode: 'submit',
    },
    {
      type: 'button', label: 'Submit 2', key: 'submit 2', theme: 'secondary', actionCode: 'submit2',
    },
    {
      type: 'button', label: 'Cancel', key: 'cancel', theme: 'cancel', actionCode: 'cancel',
    },
  ] as ButtonComponent[];

  it('should render button components', () => {
    render(<ButtonGroup buttons={buttons} onClick={vi.fn()} />);
    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('should call onClick with the button action code', () => {
    const onClick = vi.fn();
    render(<ButtonGroup buttons={buttons} onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Submit 2' }));
    expect(onClick).toHaveBeenCalledWith('submit2');
  });

  it('should translate labels when i18n is provided', () => {
    const i18n = { t: (key?: string) => `t:${key}` };
    render(<ButtonGroup buttons={buttons} onClick={vi.fn()} i18n={i18n} />);
    expect(screen.getByRole('button', { name: 't:Submit' })).toBeInTheDocument();
  });
});
