import React from 'react';
import '@testing-library/jest-dom';
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '#web-components-regional/utils/testUtils';
import { i18nMock } from '#web-components-regional/mocks';
import PaymentWidget from '../PaymentWidget';

describe('PaymentWidget (stub)', () => {
  it('renders the placeholder', () => {
    render(
      <PaymentWidget
        paymentServiceUrl="/payment"
        paymentId="id"
        additionalInputSchema={[]}
        provider="provider"
        onSuccess={vi.fn()}
        onCancel={vi.fn()}
        onPaymentFailed={vi.fn()}
        i18n={i18nMock}
      />,
    );

    expect(screen.getByTestId('payment-widget-stub')).toBeInTheDocument();
  });
});
