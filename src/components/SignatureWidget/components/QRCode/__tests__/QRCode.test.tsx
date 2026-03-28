import React from 'react';
import { render, screen } from '#web-components/utils/testUtils';
import QRCode from '..';

describe('QRCode', () => {
  const props = {
    url: 'url',
    qrCode: 'qrCode',
    title: 'title',
    description: 'description',
    timerText: 'timerText',
    onTime: jest.fn(),
  };

  it('should render component', () => {
    render(<QRCode {...props} />);
    const title = screen.getByText('title');
    const description = screen.getByText('description');
    const timerText = screen.getByText(/timerText/i);
    expect(title).toBeInTheDocument();
    expect(description).toBeInTheDocument();
    expect(timerText).toBeInTheDocument();
  });
});
