import Cookies from 'js-cookie';
import type { PaymentErrorResponse } from './types';

export class PaymentApiError extends Error {
  readonly status: number;

  readonly body: PaymentErrorResponse | null;

  constructor(status: number, body: PaymentErrorResponse | null) {
    super(body?.detail || body?.title || `Payment API error: ${status}`);
    this.name = 'PaymentApiError';
    this.status = status;
    this.body = body;
  }
}

export async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { credentials: 'include', ...options });
  if (!response.ok) {
    const body = await response.json().catch(() => null) as PaymentErrorResponse | null;
    throw new PaymentApiError(response.status, body);
  }
  if (response.status === 204) {
    return undefined as unknown as T;
  }
  return response.json() as Promise<T>;
}

export function csrfHeaders(): Record<string, string> {
  const token = Cookies.get('XSRF-TOKEN');
  return token ? { 'X-XSRF-TOKEN': token } : {};
}
