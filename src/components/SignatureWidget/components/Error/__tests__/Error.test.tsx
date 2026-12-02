import React from 'react';
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#web-components-regional/utils/testUtils';
import Error from '..';

describe('Error', () => {
  const props = {
    message: 'message',
    buttonText: 'buttonText',
    onClick: vi.fn(),
  };

  it('should render component', () => {
    render(<Error {...props} />);
    expect(screen.getByText('message')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'buttonText' })).toBeInTheDocument();
  });

  it('should call onClick when button is clicked', () => {
    render(<Error {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'buttonText' }));
    expect(props.onClick).toHaveBeenCalledTimes(1);
  });
});
