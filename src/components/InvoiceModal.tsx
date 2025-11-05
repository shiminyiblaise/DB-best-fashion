import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FileText, Download, Printer, CheckCircle } from "lucide-react";

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceData: {
    invoiceNumber: string;
    bookingId: string;
    amount: string;
    paymentMethod: string;
    status: string;
    expiryDate: string;
    token: string;
  };
  bookingDetails: {
    service: string;
    date: string;
    time: string;
    name: string;
  };
}

const InvoiceModal = ({ isOpen, onClose, invoiceData, bookingDetails }: InvoiceModalProps) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    alert("Invoice download feature would be implemented here");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Payment Invoice
          </DialogTitle>
          <DialogDescription>
            Your booking confirmation and payment details
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invoice Header */}
          <div className="text-center border-b pb-4">
            <h2 className="text-2xl font-bold text-purple-600">Daisy Fashion</h2>
            <p className="text-gray-600">Hair Salon & Beauty Studio</p>
            <div className="flex items-center justify-center mt-2">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
              <Badge variant="default" className="bg-green-500">
                Payment Confirmed
              </Badge>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Invoice Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Invoice Number:</span> {invoiceData.invoiceNumber}</p>
                <p><span className="font-medium">Booking ID:</span> {invoiceData.bookingId}</p>
                <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
                <p><span className="font-medium">Expiry Date:</span> {invoiceData.expiryDate}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Customer Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Name:</span> {bookingDetails.name}</p>
                <p><span className="font-medium">Service:</span> {bookingDetails.service}</p>
                <p><span className="font-medium">Date:</span> {bookingDetails.date}</p>
                <p><span className="font-medium">Time:</span> {bookingDetails.time}</p>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Service Charge</span>
                  <span className="font-semibold">{invoiceData.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method</span>
                  <span className="capitalize">{invoiceData.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <Badge variant="default" className="bg-green-500">
                    {invoiceData.status}
                  </Badge>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Paid</span>
                    <span className="text-purple-600">{invoiceData.amount}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Token */}
          <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="pt-6">
              <div className="text-center">
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                  Security Token
                </h4>
                <p className="text-2xl font-mono font-bold text-yellow-900 dark:text-yellow-100 mb-2">
                  {invoiceData.token}
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Keep this token safe. You'll need it to modify or cancel your booking.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handlePrint} className="flex-1">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handleDownload} className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>

          {/* Footer Note */}
          <div className="text-center text-sm text-gray-600 dark:text-gray-400 border-t pt-4">
            <p>Thank you for choosing Daisy Fashion!</p>
            <p>For any questions, contact us at info@daisyfashion.com</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceModal;