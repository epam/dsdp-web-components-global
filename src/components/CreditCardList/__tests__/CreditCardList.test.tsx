import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import {
  render, screen, fireEvent, waitFor,
} from '#shared/utils/testUtils';
import CreditCardList from '../CreditCardList';

const mockGetCards = vi.fn();
const mockDeleteCard = vi.fn();

vi.mock('../../../api/payment/cardApi', () => ({
  getCards: (...args: any[]) => mockGetCards(...args),
  deleteCard: (...args: any[]) => mockDeleteCard(...args),
}));

vi.mock('#web-components/components/Modal', () => ({
  default: ({
    isOpen, title, children, submitText, cancelText, onSubmit, onOpenChange,
  }: any) => {
    if (!isOpen) return null;
    return (
      <div data-xpath="confirm-modal">
        <div data-xpath="modal-title">{title}</div>
        <div>{children}</div>
        <button type="button" onClick={onSubmit}>{submitText}</button>
        <button type="button" onClick={() => onOpenChange(false)}>{cancelText}</button>
      </div>
    );
  },
}));

const mockI18n = {
  t: (key: string, params?: any) => (params?.maskedNumber ? `${key} ${params.maskedNumber}` : key),
  language: 'en',
} as any;

const mockOnErrorChange = vi.fn();
const mockOnLoadingChange = vi.fn();

const defaultProps = {
  i18n: mockI18n,
  paymentServiceUrl: 'https://payment.example.com',
  paymentProvider: 'stripe',
  onErrorChange: mockOnErrorChange,
  onLoadingChange: mockOnLoadingChange,
};

const mockCards = [
  {
    id: '1', bankName: 'Bank1', cardType: 'Visa', expiryDate: '12/25', maskedPan: '**** 1234',
  },
  {
    id: '2', bankName: 'Bank2', cardType: 'Mastercard', expiryDate: '11/26', maskedPan: '**** 5678',
  },
];

describe('CreditCardList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetCards.mockResolvedValue([]);
    mockDeleteCard.mockResolvedValue(undefined);
  });

  it('renders title', async () => {
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.queryByRole('progressbar')).not.toBeInTheDocument());
    expect(screen.getByText('components:creditCardList.title')).toBeInTheDocument();
  });

  it('shows loading spinner while fetching', () => {
    mockGetCards.mockReturnValue(new Promise(() => {}));
    render(<CreditCardList {...defaultProps} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('calls getCards with paymentServiceUrl and paymentProvider', async () => {
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(mockGetCards).toHaveBeenCalledWith('https://payment.example.com', 'stripe'));
  });

  it('calls onErrorChange when getCards fails', async () => {
    mockGetCards.mockRejectedValue(new Error('fetch failed'));
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => {
      expect(mockOnErrorChange).toHaveBeenCalledWith('components:creditCardList.loadingError');
    });
  });

  it('calls onLoadingChange while fetching cards', async () => {
    render(<CreditCardList {...defaultProps} />);
    expect(mockOnLoadingChange).toHaveBeenCalledWith(true);
    await waitFor(() => expect(mockOnLoadingChange).toHaveBeenCalledWith(false));
  });

  it('shows empty state when no cards returned', async () => {
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => {
      expect(screen.getByText('components:creditCardList.noCards')).toBeInTheDocument();
    });
  });

  it('renders bank name and masked number', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => {
      expect(screen.getByText('Bank1')).toBeInTheDocument();
      expect(screen.getByText('**** 1234')).toBeInTheDocument();
      expect(screen.getByText('Bank2')).toBeInTheDocument();
      expect(screen.getByText('**** 5678')).toBeInTheDocument();
    });
  });

  it('opens confirm modal when delete button clicked', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.getByText('Bank1')).toBeInTheDocument());
    const deleteButtons = screen.getAllByRole('button', { name: 'components:creditCardList.removeCard' });
    fireEvent.click(deleteButtons[0]);
    expect(screen.getByTestId('confirm-modal')).toBeInTheDocument();
  });

  it('calls deleteCard with correct args when confirmed', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.getByText('Bank1')).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'components:creditCardList.removeCard' })[0]);
    fireEvent.click(screen.getByText('components:creditCardList.remove'));
    await waitFor(() => {
      expect(mockDeleteCard).toHaveBeenCalledWith('https://payment.example.com', '1', 'stripe');
    });
  });

  it('removes card from list after successful delete', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.getByText('Bank1')).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'components:creditCardList.removeCard' })[0]);
    fireEvent.click(screen.getByText('components:creditCardList.remove'));
    await waitFor(() => expect(screen.queryByText('Bank1')).not.toBeInTheDocument());
    expect(screen.getByText('Bank2')).toBeInTheDocument();
  });

  it('calls onErrorChange when deleteCard fails', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    mockDeleteCard.mockRejectedValue(new Error('delete failed'));
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.getByText('Bank1')).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'components:creditCardList.removeCard' })[0]);
    fireEvent.click(screen.getByText('components:creditCardList.remove'));
    await waitFor(() => {
      expect(mockOnErrorChange).toHaveBeenCalledWith('components:creditCardList.loadingError');
    });
  });

  it('closes modal when cancel clicked', async () => {
    mockGetCards.mockResolvedValue(mockCards);
    render(<CreditCardList {...defaultProps} />);
    await waitFor(() => expect(screen.getByText('Bank1')).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'components:creditCardList.removeCard' })[0]);
    expect(screen.getByTestId('confirm-modal')).toBeInTheDocument();
    fireEvent.click(screen.getByText('components:creditCardList.cancel'));
    expect(screen.queryByTestId('confirm-modal')).not.toBeInTheDocument();
  });
});
