import React, { FC, useRef, useState } from 'react';
import {
  Alert,
  AlertBody,
  AlertContent,
  AlertFooter,
  AlertHeader,
  AlertOverlay,
  AlertProps,
  AlertTitle,
  Button,
  Paragraph
} from '@jatango/design';
import { CardDeclineCode, PaymentErrorCode } from '@/api';

export type PaymentErrorAlertProps = AlertProps & {
  errorCode?: PaymentErrorCode | null;
  declineCode?: CardDeclineCode | null;
  message?: string;
  onCancel?: () => void | Promise<void>;
  onChangeCard?: () => void;
  cancelOrder?: boolean;
};

function getErrorMessage(errorCode: PaymentErrorCode): string {
  switch (errorCode) {
    case PaymentErrorCode.AMOUNT_TOO_LARGE:
      return 'Your purchase amount is over the maximum allowable amount, please remove items from your cart and try again.';
    case PaymentErrorCode.AMOUNT_TOO_SMALL:
      return 'Your purchase amount is below the minimum allowable amount, please add items from your cart and try again.';
    case PaymentErrorCode.CARD_DECLINED:
      return 'Your card was declined.';
    case PaymentErrorCode.EXPIRED_CARD:
      return 'Your card is expired.';
    case PaymentErrorCode.INCORRECT_ADDRESS:
      return 'Incorrect billing or shipping address.';
    case PaymentErrorCode.INCORRECT_CVC:
      return 'Incorrect card security code (CVC).';
    case PaymentErrorCode.INCORRECT_NUMBER:
      return 'Incorrect card number.';
    case PaymentErrorCode.INCORRECT_ZIP:
      return 'Incorrect ZIP code';
    case PaymentErrorCode.INSUFFICIENT_FUNDS:
      return 'Insufficient funds.';
    default:
      return 'Error processing transaction.';
  }
}

function getDeclineMessage(declineCode: CardDeclineCode): string {
  switch (declineCode) {
    case CardDeclineCode.AUTHENTICATION_REQUIRED:
      return 'Additional authentication may be required, please contact your card issuer.';
    case CardDeclineCode.APPROVE_WITH_ID:
      return 'Your card must be approved with an ID, please contact your card issuer.';
    case CardDeclineCode.CARD_NOT_SUPPORTED:
      return 'Your card is not supported by Jatango, please select a different card and try again.';
    case CardDeclineCode.CURRENCY_NOT_SUPPORTED:
      return 'Your card does not support the specified purchase currency, please select a different card and try again.';
    case CardDeclineCode.DUPLICATE_TRANSACTION:
      return 'You have recently made a similar transaction with the same amount, please check with your card issuer.';
    case CardDeclineCode.EXPIRED_CARD:
      return 'Your card is expired, plesae select a different card and try again.';
    case CardDeclineCode.INCORRECT_NUMBER:
      return 'Incorrect card number.';
    case CardDeclineCode.INCORRECT_CVC:
      return 'Incorrect card security code (CVC).';
    case CardDeclineCode.INCORRECT_ZIP:
      return 'Incorrect ZIP code.';
    case CardDeclineCode.INSUFFICIENT_FUNDS:
      return 'Insufficient funds, please select a different card and try again.';
    case CardDeclineCode.INVALID_ACCOUNT:
      return 'Your card or the account your card is connected to is invalid, please contact your card issuer';
    case CardDeclineCode.INVALID_AMOUNT:
      return 'The payment amount is invalid or exceeds the maximum allowable amount for your card, please contact your card issuer.';
    case CardDeclineCode.INVALID_CVC:
      return "Your card's security code (CVC) is invalid.";
    case CardDeclineCode.INVALID_EXPIRY_MONTH:
      return 'Invalid card expiry date.';
    case CardDeclineCode.INVALID_EXPIRY_YEAR:
      return 'Invalid card expiry year.';
    case CardDeclineCode.INVALID_NUMBER:
      return 'Your card number is incorrect.';
    case CardDeclineCode.INVALID_PIN:
      return 'Invalid card PIN code.';
    case CardDeclineCode.ISSUER_NOT_AVAILABLE:
      return 'We cannot contact your card issuer to complete the payment, please try again later.';
    case CardDeclineCode.NEW_ACCOUNT_INFORMATION_AVAILABLE:
      return 'There is new account information available for your card, please contact your card issuer.';
    case CardDeclineCode.NOT_PERMITTED:
      return 'This payment is not permitted, please contact your card issuer.';
    case CardDeclineCode.ONLINE_OR_OFFLINE_PIN_REQUIRED:
    case CardDeclineCode.OFFLINE_PIN_REQUIRED:
      return 'The card was declined because it requires a PIN.';
    case CardDeclineCode.PIN_TRY_EXCEEDED:
      return 'You have exceeded the maximum number of PIN tries, please select a different card.';
    case CardDeclineCode.PROCESSING_ERROR:
      return 'There was an error processing your payment, please try again later.';
    case CardDeclineCode.RESTRICTED_CARD:
      return 'Your card is currently restricted, please contact your card issuer.';
    case CardDeclineCode.TESTMODE_DECLINE:
      return 'This is a test card, please use a real card.';
    case CardDeclineCode.WITHDRAWAL_COUNT_LIMIT_EXCEEDED:
      return 'You have exceeded the balance or credit limit available on your card, please select a different card and try again.';
    case CardDeclineCode.CARD_VELOCITY_EXCEEDED:
      return "Your card's  purchase velocity has been exceeded, please try again later.";
    default:
      return 'Please contact your card issuer for more information.';
  }
}

export const PaymentErrorAlert: FC<PaymentErrorAlertProps> = ({
  onClose,
  onCancel,
  onChangeCard,
  errorCode,
  declineCode,
  cancelOrder,
  ...props
}) => {
  const leastDestructiveRef = useRef<HTMLButtonElement>(null);
  const [canceling, setCanceling] = useState<boolean>(false);
  let message = 'Payment error, please contact support.';
  let declineMessage = '';

  if (errorCode) {
    message = getErrorMessage(errorCode);
  }

  if (declineCode) {
    declineMessage = getDeclineMessage(declineCode);
  }

  return (
    <Alert onClose={onClose} {...props}>
      <AlertOverlay />
      <AlertContent initialFocusRef={leastDestructiveRef}>
        <AlertHeader>
          <AlertTitle>Payment failed</AlertTitle>
        </AlertHeader>
        <AlertBody pb="1rem">
          <Paragraph>
            {message}
            <br />
            <br />
            {declineMessage}
          </Paragraph>
        </AlertBody>
        <AlertFooter>
          {cancelOrder ? (
            <Button
              onPress={async () => {
                setCanceling(true);
                await onCancel?.();
                setCanceling(false);
                onClose?.();
              }}
              isLoading={canceling}
              ref={leastDestructiveRef}
              colorScheme="red"
              flex="1"
            >
              Cancel order
            </Button>
          ) : (
            <Button onPress={onClose} ref={leastDestructiveRef} variant="text" flex="1">
              Cancel
            </Button>
          )}
          <Button onPress={onChangeCard} colorScheme="primary" variant={cancelOrder ? 'outline' : 'solid'} flex="1">
            Change card
          </Button>
        </AlertFooter>
      </AlertContent>
    </Alert>
  );
};

export default PaymentErrorAlert;
