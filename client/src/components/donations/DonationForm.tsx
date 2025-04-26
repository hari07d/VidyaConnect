import React, { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import PaymentForm from './PaymentForm';
import TranslatedText from '../TranslatedText';
import { queryClient } from '@/lib/queryClient';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export interface DonationFormProps {
  devoteeId?: number;
  onSuccess?: (donationId: number) => void;
  projectId?: number;
}

const DonationForm: React.FC<DonationFormProps> = ({ devoteeId, onSuccess, projectId }) => {
  const { toast } = useToast();
  const [amount, setAmount] = useState('1000');
  const [purpose, setPurpose] = useState('');
  const [category, setCategory] = useState('temple');
  const [paymentType, setPaymentType] = useState('stripe');
  const [taxBenefits, setTaxBenefits] = useState(false);
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState('monthly');
  const [step, setStep] = useState<'details' | 'payment'>('details');
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [donationId, setDonationId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numeric input
    const value = e.target.value.replace(/[^0-9]/g, '');
    setAmount(value);
  };

  const createPaymentIntent = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: parseFloat(amount),
          devoteeId,
          purpose,
          category,
          taxBenefits,
          projectId,
          isRecurring,
          frequency: isRecurring ? frequency : null
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment intent');
      }

      const data = await response.json();
      setClientSecret(data.clientSecret);
      setDonationId(data.donationId);
      setStep('payment');
    } catch (error) {
      console.error('Error creating payment intent:', error);
      toast({
        title: 'Error',
        description: 'Failed to initialize payment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualPayment = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount,
          devoteeId,
          purpose,
          category,
          paymentType,
          taxBenefits,
          projectId,
          isRecurring,
          frequency: isRecurring ? frequency : null,
          status: 'pending',
          date: new Date().toISOString().split('T')[0]
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create donation record');
      }

      const data = await response.json();
      toast({
        title: 'Success',
        description: 'Donation record created successfully.',
      });

      // Invalidate donations cache to refresh lists
      queryClient.invalidateQueries({ queryKey: ['/api/donations'] });
      
      if (onSuccess) {
        onSuccess(data.id);
      }
    } catch (error) {
      console.error('Error creating donation:', error);
      toast({
        title: 'Error',
        description: 'Failed to create donation record. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    toast({
      title: 'Success',
      description: 'Your donation was processed successfully. Thank you for your contribution!',
    });
    
    // Invalidate donations cache to refresh lists
    queryClient.invalidateQueries({ queryKey: ['/api/donations'] });
    
    if (onSuccess && donationId) {
      onSuccess(donationId);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: 'Error',
        description: 'Please enter a valid donation amount.',
        variant: 'destructive',
      });
      return;
    }

    if (paymentType === 'stripe') {
      createPaymentIntent();
    } else {
      handleManualPayment();
    }
  };

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader className="bg-gradient-to-r from-orange-100 to-amber-50 rounded-t-lg border-b">
        <CardTitle>
          <TranslatedText en="Make a Donation" />
        </CardTitle>
        <CardDescription>
          <TranslatedText en="Support the temple's activities and seva programs" />
        </CardDescription>
      </CardHeader>
      
      {step === 'details' ? (
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="amount">
                <TranslatedText en="Donation Amount (₹)" />
              </Label>
              <Input
                id="amount"
                type="text"
                value={amount}
                onChange={handleAmountChange}
                placeholder="Enter amount"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="purpose">
                <TranslatedText en="Purpose (Optional)" />
              </Label>
              <Input
                id="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Enter donation purpose"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">
                <TranslatedText en="Category" />
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="temple">Temple Maintenance</SelectItem>
                  <SelectItem value="education">Education Programs</SelectItem>
                  <SelectItem value="community">Community Services</SelectItem>
                  <SelectItem value="festivals">Festivals & Celebrations</SelectItem>
                  <SelectItem value="annadanam">Annadanam (Food Distribution)</SelectItem>
                  <SelectItem value="construction">Construction Projects</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="payment-type">
                <TranslatedText en="Payment Method" />
              </Label>
              <RadioGroup value={paymentType} onValueChange={setPaymentType} className="flex flex-col space-y-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="stripe" id="card-payment" />
                  <Label htmlFor="card-payment">Card Payment (Stripe)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="upi" id="upi-payment" />
                  <Label htmlFor="upi-payment">UPI Transfer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="cash-payment" />
                  <Label htmlFor="cash-payment">Cash</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cheque" id="cheque-payment" />
                  <Label htmlFor="cheque-payment">Cheque</Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="tax-benefits"
                checked={taxBenefits}
                onCheckedChange={setTaxBenefits}
              />
              <Label htmlFor="tax-benefits">
                <TranslatedText en="Claim Tax Benefits" />
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="recurring-donation"
                checked={isRecurring}
                onCheckedChange={setIsRecurring}
              />
              <Label htmlFor="recurring-donation">
                <TranslatedText en="Make this a recurring donation" />
              </Label>
            </div>
            
            {isRecurring && (
              <div className="space-y-2 ml-6">
                <Label htmlFor="frequency">
                  <TranslatedText en="Frequency" />
                </Label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
          
          <CardFooter className="flex justify-between">
            <Button variant="outline" type="button" onClick={() => onSuccess && onSuccess(-1)}>
              <TranslatedText en="Cancel" />
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 
                <TranslatedText en="Processing..." /> : 
                <TranslatedText en="Continue to Payment" />
              }
            </Button>
          </CardFooter>
        </form>
      ) : (
        <CardContent className="pt-4">
          {clientSecret && (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <PaymentForm onSuccess={handlePaymentSuccess} />
            </Elements>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default DonationForm;