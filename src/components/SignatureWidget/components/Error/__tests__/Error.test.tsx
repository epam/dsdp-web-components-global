import React from 'react';
import { render, screen } from '#web-components/utils/testUtils';
import Error from '..';

describe('Error', () => {
  const props = {
    message: 'message',
    buttonText: 'buttonText',
    onClick: jest.fn(),
  };

  it('should render component', () => {
    render(<Error {...props} />);
    const message = screen.getByText('message');
    const button = screen.getByRole('button');
    expect(message).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });
});
