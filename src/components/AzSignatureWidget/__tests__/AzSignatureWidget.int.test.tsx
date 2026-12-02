import React from 'react';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import { render, screen } from '#web-components-regional/utils/testUtils';
import { i18nMock } from '#web-components-regional/mocks';
import AzSignatureWidget from '../AzSignatureWidget';

describe('AzSignatureWidget (stub)', () => {
  it('renders the placeholder for the verification code flow', () => {
    render(<AzSignatureWidget isSigningInProgress signDetails={{ verification_code: 123456 }} i18n={i18nMock} />);

    expect(screen.getByTestId('az-signature-widget-stub')).toBeInTheDocument();
  });

  it('renders the placeholder for the QR code flow', () => {
    render(
      <AzSignatureWidget isSigningInProgress signDetails={{ url: 'https://example.com', ttl: 300 }} i18n={i18nMock} />,
    );

    expect(screen.getByTestId('az-signature-widget-stub')).toBeInTheDocument();
  });
});
