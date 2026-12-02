import React from 'react';
import type { i18n as I18n } from 'i18next';
import type { FormioFieldSchema } from '../../api/payment/types';
import type { PaymentWidgetStep } from './constants';

export interface PaymentWidgetProps {
  paymentServiceUrl: string;
  paymentId: string;
  additionalInputSchema: FormioFieldSchema[];
  provider: string;
  onSuccess: () => void;
  onError?: (message: string) => void;
  onCancel: () => void;
  onPaymentFailed: () => void;
  onStepChange?: (step: PaymentWidgetStep) => void;
  i18n: I18n;
  evalContext?: Record<string, unknown>;
}

/**
 * Stub of the AZ step-based payment widget. Keeps the props contract of the real implementation
 * so portals can use it without changes; it renders only an empty placeholder and never calls the callbacks.
 */
export default function PaymentWidget(_props: Readonly<PaymentWidgetProps>) {
  return <div data-testid="payment-widget-stub" />;
}
