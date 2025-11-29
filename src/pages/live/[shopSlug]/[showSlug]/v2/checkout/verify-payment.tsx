import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import PaymentProcessing from '@/componentsV2/loading/PaymentProcessing';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY!);

const VerifyPayment = () => {
  const router = useRouter();
  const { id, payment_intent, payment_intent_client_secret } = router.query;
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (payment_intent && payment_intent_client_secret) {
        const stripe = await stripePromise;
        const { paymentIntent } = await stripe!.retrievePaymentIntent(payment_intent_client_secret as string);

        if (paymentIntent?.status !== 'succeeded') {
          router.push(`/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout/payment-methods?id=${id}&snackbar=true`);
        } else {
          router.push(`/live/${router.query.shopSlug}/${router.query.showSlug}/v2/checkout/complete?id=${id}`);
        }
      }
      setVerifying(false);
    };

    checkPaymentStatus();
  }, [router, id, payment_intent, payment_intent_client_secret]);

  if (verifying) {
    return <PaymentProcessing />;
  }

  return null;
};

export default VerifyPayment;