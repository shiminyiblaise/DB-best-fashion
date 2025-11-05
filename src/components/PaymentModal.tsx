import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Smartphone, Building2, CheckCircle, AlertCircle } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingDetails: {
    service: string;
    price: string;
    date: string;
    time: string;
    name: string;
  };
  onPaymentSuccess: (paymentData: any) => void;
}

const PaymentModal = ({ isOpen, onClose, bookingDetails, onPaymentSuccess }: PaymentModalProps) => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });
  const [mobileDetails, setMobileDetails] = useState({
    provider: "",
    number: "",
    amount: ""
  });
  const [bankDetails, setBankDetails] = useState({
    accountNumber: "",
    routingNumber: "",
    accountName: "",
    bankName: ""
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: method selection, 2: payment details, 3: confirmation

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate invoice data
    const invoiceData = {
      invoiceNumber: `INV-${Date.now()}`,
      bookingId: `BK-${Date.now()}`,
      amount: bookingDetails.price,
      paymentMethod,
      status: "paid",
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
      token: `TOKEN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };

    setIsProcessing(false);
    setStep(3);
    onPaymentSuccess(invoiceData);
  };

  const resetModal = () => {
    setStep(1);
    setPaymentMethod("");
    setCardDetails({ number: "", expiry: "", cvv: "", name: "" });
    setMobileDetails({ provider: "", number: "", amount: "" });
    setBankDetails({ accountNumber: "", routingNumber: "", accountName: "", bankName: "" });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Complete Payment</DialogTitle>
          <DialogDescription>
            {step === 1 && "Choose your payment method"}
            {step === 2 && "Enter payment details"}
            {step === 3 && "Payment successful!"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {step === 1 && (
            <>
              <Card className="p-4">
                <div className="text-center mb-4">
                  <h3 className="font-semibold">{bookingDetails.service}</h3>
                  <p className="text-2xl font-bold text-purple-600">{bookingDetails.price}</p>
                  <p className="text-sm text-gray-600">{bookingDetails.date} at {bookingDetails.time}</p>
                </div>
              </Card>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setPaymentMethod("visa");
                    setStep(2);
                  }}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Visa/Mastercard
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setPaymentMethod("mtn");
                    setStep(2);
                  }}
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  MTN Mobile Money
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setPaymentMethod("orange");
                    setStep(2);
                  }}
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  Orange Money
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setPaymentMethod("bank");
                    setStep(2);
                  }}
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Bank Transfer
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {paymentMethod === "visa" && (
                <>
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="cardName">Cardholder Name</Label>
                    <Input
                      id="cardName"
                      placeholder="John Doe"
                      value={cardDetails.name}
                      onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                      required
                    />
                  </div>
                </>
              )}

              {(paymentMethod === "mtn" || paymentMethod === "orange") && (
                <>
                  <div>
                    <Label htmlFor="mobileNumber">Mobile Number</Label>
                    <Input
                      id="mobileNumber"
                      placeholder="+237 6XX XXX XXX"
                      value={mobileDetails.number}
                      onChange={(e) => setMobileDetails({...mobileDetails, number: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      value={bookingDetails.price.replace('$', '')}
                      readOnly
                    />
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      You will receive a confirmation SMS to complete the transaction.
                    </p>
                  </div>
                </>
              )}

              {paymentMethod === "bank" && (
                <>
                  <div>
                    <Label htmlFor="accountNumber">Account Number</Label>
                    <Input
                      id="accountNumber"
                      placeholder="Enter account number"
                      value={bankDetails.accountNumber}
                      onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="routingNumber">Routing Number</Label>
                    <Input
                      id="routingNumber"
                      placeholder="Enter routing number"
                      value={bankDetails.routingNumber}
                      onChange={(e) => setBankDetails({...bankDetails, routingNumber: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="accountName">Account Name</Label>
                    <Input
                      id="accountName"
                      placeholder="Enter account name"
                      value={bankDetails.accountName}
                      onChange={(e) => setBankDetails({...bankDetails, accountName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="bankName">Bank Name</Label>
                    <Input
                      id="bankName"
                      placeholder="Enter bank name"
                      value={bankDetails.bankName}
                      onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                      required
                    />
                  </div>
                </>
              )}

              <div className="flex space-x-2">
                <Button type="button" variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="submit" className="flex-1" disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Pay Now"}
                </Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h3 className="text-xl font-semibold">Payment Successful!</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your booking has been confirmed. You will receive an invoice via email.
              </p>
              <Button onClick={handleClose} className="w-full">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;