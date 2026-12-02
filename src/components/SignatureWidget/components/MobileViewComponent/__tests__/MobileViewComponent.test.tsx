import React from 'react';
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#web-components-regional/utils/testUtils';
import MobileViewComponent from '../MobileViewComponent';

describe('MobileViewComponent', () => {
  const props = {
    title: 'title',
    description: 'description',
    buttonText: 'buttonText',
    onClick: vi.fn(),
  };

  it('should render title, description and button', () => {
    render(<MobileViewComponent {...props} />);
    expect(screen.getByText('title')).toBeInTheDocument();
    expect(screen.getByText('description')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'buttonText' })).toBeInTheDocument();
  });

  it('should call onClick when button is clicked', () => {
    render(<MobileViewComponent {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'buttonText' }));
    expect(props.onClick).toHaveBeenCalledTimes(1);
  });
});
