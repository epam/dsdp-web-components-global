import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { getCards, deleteCard } from '../cardApi';

const mockRequest = vi.fn();
const mockHeaders = { 'X-CSRF-Token': 'token' };

vi.mock('../httpClient', () => ({
  request: (...args: unknown[]) => mockRequest(...args),
  csrfHeaders: () => mockHeaders,
}));

describe('cardApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockRequest.mockResolvedValue(undefined);
  });

  it('getCards requests the payment-cards list endpoint', async () => {
    await getCards('https://host', 'default');
    expect(mockRequest).toHaveBeenCalledWith('https://host/api/payment-cards/list?provider=default');
  });

  it('deleteCard sends DELETE to the payment-cards endpoint with csrf headers', async () => {
    await deleteCard('https://host', 'card-1', 'default');
    expect(mockRequest).toHaveBeenCalledWith(
      'https://host/api/payment-cards/card-1?provider=default',
      { method: 'DELETE', headers: mockHeaders },
    );
  });

  it('deleteCard encodes the card id and provider', async () => {
    await deleteCard('https://host', 'a/b c', 'P&Q');
    expect(mockRequest).toHaveBeenCalledWith(
      'https://host/api/payment-cards/a%2Fb%20c?provider=P%26Q',
      expect.objectContaining({ method: 'DELETE' }),
    );
  });
});
