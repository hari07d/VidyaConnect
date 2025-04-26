import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import TranslatedText from '../TranslatedText';

interface PaymentFormProps {
  onSuccess: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin,
        },
        redirect: 'if_required',
      });

      if (error) {
        // Show error to your customer (for example, payment details incomplete)
        setErrorMessage(error.message || 'An unexpected error occurred.');
        toast({
          title: 'Payment Failed',
          description: error.message || 'An unexpected error occurred.',
          variant: 'destructive',
        });
      } else {
        // Your customer will be redirected to your `return_url`.
        // For some payment methods like iDEAL, your customer will be redirected to an intermediate
        // site first to authorize the payment, then redirected to the `return_url`.
        setErrorMessage(null);
        toast({
          title: 'Payment Successful',
          description: 'Thank you for your donation!',
        });
        onSuccess();
      }
    } catch (err) {
      console.error('Payment error:', err);
      setErrorMessage('An unexpected error occurred.');
      toast({
        title: 'Payment Error',
        description: 'An unexpected error occurred while processing your payment.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="p-4 mb-4 border border-amber-200 bg-amber-50">
        <PaymentElement />
      </Card>
      
      {errorMessage && (
        <div className="text-red-500 my-2 text-sm">{errorMessage}</div>
      )}
      
      <div className="flex justify-end space-x-4 mt-4">
        <Button variant="outline" type="button" disabled={isSubmitting}>
          <TranslatedText en="Back" />
        </Button>
        <Button type="submit" disabled={!stripe || isSubmitting}>
          {isSubmitting ? (
            <TranslatedText en="Processing..." />
          ) : (
            <TranslatedText en="Complete Donation" />
          )}
        </Button>
      </div>
    </form>
  );
};

export default PaymentForm;