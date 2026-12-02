import React from 'react';
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '#web-components-regional/utils/testUtils';
import QRCode from '..';

describe('QRCode', () => {
  const props = {
    url: 'url',
    qrCode: 'qrCode',
    title: 'title',
    description: 'description',
    timerText: 'timerText',
    onTime: vi.fn(),
  };

  it('should render component', () => {
    render(<QRCode {...props} />);
    expect(screen.getByText('title')).toBeInTheDocument();
    expect(screen.getByText('description')).toBeInTheDocument();
    expect(screen.getByText(/timerText/i)).toBeInTheDocument();
  });

  it('should render QR code image linking to the url', () => {
    render(<QRCode {...props} />);
    const image = screen.getByRole('img', { name: 'title' });
    expect(image).toHaveAttribute('src', 'data:image/bmp;base64,qrCode');
    expect(image.closest('a')).toHaveAttribute('href', 'url');
  });

  it('should report remaining time', () => {
    render(<QRCode {...props} />);
    expect(props.onTime).toHaveBeenCalledWith(expect.any(Number));
  });
});
