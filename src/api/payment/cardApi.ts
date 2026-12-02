import type { SavedCard } from './types';
import { request, csrfHeaders } from './httpClient';

export const getCards = (baseUrl: string, provider: string): Promise<SavedCard[]> => request(
  `${baseUrl}/api/payment-cards/list?provider=${encodeURIComponent(provider)}`,
);

export const deleteCard = (
  baseUrl: string,
  id: string,
  provider: string,
): Promise<void> => request(
  `${baseUrl}/api/payment-cards/${encodeURIComponent(id)}?provider=${encodeURIComponent(provider)}`,
  {
    method: 'DELETE',
    headers: csrfHeaders(),
  },
);
