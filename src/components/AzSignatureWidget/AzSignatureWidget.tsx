import React from 'react';
import type { i18n as I18n } from 'i18next';

type SignDetails = { url: string, ttl: number } | { verification_code: number };

export interface AzSignatureWidgetProps {
  isSigningInProgress?: boolean;
  signDetails: SignDetails;
  i18n: I18n
}

/**
 * Stub of the AZ signature widget (Asan Imza / SIMA). Keeps the props contract of the real
 * implementation so portals can use it without changes; it renders only an empty placeholder.
 */
export default function AzSignatureWidget(_props: Readonly<AzSignatureWidgetProps>) {
  return <div data-testid="az-signature-widget-stub" />;
}
