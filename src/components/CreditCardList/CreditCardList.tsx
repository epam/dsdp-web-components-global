import React, { useCallback, useEffect, useState } from 'react';
import { Box, CircularProgress, makeStyles } from '@material-ui/core';
import type { i18n as I18n } from 'i18next';
import { TrashIcon } from '@phosphor-icons/react';
import Typography from '#web-components/components/Typography';
import IconButton from '#web-components/components/IconButton';
import Modal from '#web-components/components/Modal';
import { ButtonVariants } from '#web-components/components/Button/Button';
import { getCards, deleteCard } from '../../api/payment/cardApi';
import type { SavedCard } from '../../api/payment/types';
import styles from './CreditCardList.styles';

export interface CreditCardListProps {
  i18n: I18n;
  paymentServiceUrl: string;
  paymentProvider: string;
  onErrorChange?: (error: string | null) => void;
  onLoadingChange?: (isLoading: boolean) => void;
}

const useStyles = makeStyles(styles, { name: 'CreditCardList' });

export default function CreditCardList({
  i18n,
  paymentServiceUrl,
  paymentProvider,
  onErrorChange,
  onLoadingChange,
}: Readonly<CreditCardListProps>) {
  const classes = useStyles();
  const baseUrl = paymentServiceUrl;
  const provider = paymentProvider;

  const [cards, setCards] = useState<SavedCard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmCard, setConfirmCard] = useState<SavedCard | null>(null);

  useEffect(() => {
    setIsLoading(true);
    onLoadingChange?.(true);
    onErrorChange?.(null);
    getCards(baseUrl, provider)
      .then(setCards)
      .catch(() => onErrorChange?.(i18n.t<string>('components:creditCardList.loadingError')))
      .finally(() => {
        setIsLoading(false);
        onLoadingChange?.(false);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = useCallback(async (cardId: string) => {
    setDeletingId(cardId);
    try {
      await deleteCard(baseUrl, cardId, provider);
      setCards((prev) => prev.filter((c) => c.id !== cardId));
    } catch {
      onErrorChange?.(i18n.t<string>('components:creditCardList.loadingError'));
    } finally {
      setDeletingId(null);
    }
  }, [baseUrl, provider, onErrorChange, i18n]);

  const handleConfirmDelete = useCallback(() => {
    if (confirmCard) {
      handleDelete(confirmCard.id);
      setConfirmCard(null);
    }
  }, [confirmCard, handleDelete]);

  return (
    <>
      <Box className={classes.root}>
        <Typography variant="h2">
          {i18n.t<string>('components:creditCardList.title')}
        </Typography>

        <Box className={classes.box}>

          {isLoading && <CircularProgress size={24} />}

          {!isLoading && cards.length === 0 && (
            <Box className={classes.emptyState}>
              <Typography variant="textRegular">
                {i18n.t<string>('components:creditCardList.noCards')}
              </Typography>
            </Box>
          )}

          {cards.map((card) => (
            <Box key={card.id} className={classes.cardItem}>
              <Box className={classes.cardItemRow}>
                <Typography variant="accentMedium">
                  {card.bankName}
                </Typography>
                <IconButton
                  className={classes.removeButton}
                  disabled={deletingId === card.id}
                  onClick={() => setConfirmCard(card)}
                  aria-label={i18n.t<string>('components:creditCardList.removeCard')}
                >
                  <TrashIcon size={16} />
                </IconButton>
              </Box>
              <Typography variant="textRegular">
                {card.maskedPan}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
      <Modal
        isOpen={!!confirmCard}
        onOpenChange={(open: boolean) => {
          if (!open) setConfirmCard(null);
        }}
        title={i18n.t<string>(
          'components:creditCardList.removeConfirmTitle',
          { maskedNumber: confirmCard?.maskedPan ?? '' },
        )}
        submitText={i18n.t<string>('components:creditCardList.remove')}
        cancelText={i18n.t<string>('components:creditCardList.cancel')}
        onSubmit={handleConfirmDelete}
        scroll="body"
        submitButtonVariant={ButtonVariants.secondary}
        closeButtonVariant={ButtonVariants.primary}
      >
        <Typography variant="textRegular">
          {i18n.t<string>('components:creditCardList.removeConfirmText')}
        </Typography>
      </Modal>
    </>
  );
}
