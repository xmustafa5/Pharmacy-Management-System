import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, FileText, Upload, CheckCircle } from 'lucide-react';

export function InvoiceDetailsPage() {
  const { id } = useParams();
  const [invoiceStatus, setInvoiceStatus] = useState<'pending' | 'paid'>('pending');
  const [hasReceipt, setHasReceipt] = useState(false);

  // Mock invoice data - in real app would fetch based on ID
  const invoice = {
    id: id || '1',
    invoiceNo: 'INV-2024-001',
    supplierName: 'MedCorp Distributors',
    supplierContact: {
      email: 'orders@medcorp.com',
      phone: '+1 (555) 123-4567',
      address: '123 Medical Plaza, Healthcare City, HC 12345'
    },
    arrivalDate: '2024-01-05',
    dueDate: '2024-01-18',
    amount: 1850.00,
    items: [
      { name: 'Paracetamol 500mg', quantity: 50, unitPrice: 15.50, total: 775.00 },
      { name: 'Amoxicillin 250mg', quantity: 25, unitPrice: 28.00, total: 700.00 },
      { name: 'Vitamin D3 1000IU', quantity: 30, unitPrice: 12.50, total: 375.00 }
    ],
    linkedFile: 'invoice-2024-001.pdf',
    notes: 'Regular monthly order. Standard payment terms apply.'
  };

  const handleMarkPaid = () => {
    setInvoiceStatus('paid');
  };

  const handleUploadReceipt = () => {
    // Mock file upload
    setHasReceipt(true);
  };

  const isOverdue = new Date(invoice.dueDate) < new Date() && invoiceStatus === 'pending';
  const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/invoices">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Invoices
          </Button>
        </Link>
        <div className="flex-1">
          <h1>Invoice {invoice.invoiceNo}</h1>
          <p className="text-muted-foreground">Detailed invoice information and actions</p>
        </div>
        <div className="flex gap-2">
          {invoiceStatus === 'pending' && (
            <Button onClick={handleMarkPaid} className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Mark as Paid
            </Button>
          )}
          <Button variant="outline" onClick={handleUploadReceipt} className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Receipt
          </Button>
        </div>
      </div>

      {/* Status Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant={invoiceStatus === 'paid' ? 'default' : isOverdue ? 'destructive' : 'secondary'} className="mt-1">
                  {invoiceStatus === 'paid' ? 'Paid' : isOverdue ? 'Overdue' : 'Pending'}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Amount</p>
                <p className="text-2xl font-bold">${invoice.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className={`font-medium ${isOverdue ? 'text-red-600' : ''}`}>
                  {invoice.dueDate}
                </p>
              </div>
            </div>
            {hasReceipt && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm">Receipt uploaded</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Invoice Details */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice Information</CardTitle>
            <CardDescription>Basic invoice details and timeline</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Invoice Number</p>
                <p className="font-medium">{invoice.invoiceNo}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Supplier</p>
                <p className="font-medium">{invoice.supplierName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Arrival Date</p>
                <p className="font-medium">{invoice.arrivalDate}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Due</p>
                <p className="font-medium">{invoice.dueDate}</p>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">Linked File</p>
              <div className="flex items-center gap-2 mt-1">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{invoice.linkedFile}</span>
                <Button size="sm" variant="outline">View</Button>
              </div>
            </div>

            {invoice.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Notes</p>
                <p className="text-sm">{invoice.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Supplier Information */}
        <Card>
          <CardHeader>
            <CardTitle>Supplier Details</CardTitle>
            <CardDescription>Contact information and address</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Company Name</p>
              <p className="font-medium">{invoice.supplierName}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-sm">{invoice.supplierContact.email}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="text-sm">{invoice.supplierContact.phone}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="text-sm">{invoice.supplierContact.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Items */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Items</CardTitle>
          <CardDescription>Detailed breakdown of items and costs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Items Table */}
            <div className="border rounded-lg">
              <table className="w-full">
                <thead className="border-b bg-muted/50">
                  <tr>
                    <th className="text-left p-3">Item</th>
                    <th className="text-right p-3">Quantity</th>
                    <th className="text-right p-3">Unit Price</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr key={index} className="border-b last:border-b-0">
                      <td className="p-3 font-medium">{item.name}</td>
                      <td className="p-3 text-right">{item.quantity}</td>
                      <td className="p-3 text-right">${item.unitPrice.toFixed(2)}</td>
                      <td className="p-3 text-right">${item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-medium text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>Timeline of payment-related activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Invoice created</p>
                <p className="text-xs text-muted-foreground">January 5, 2024 at 10:30 AM</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Payment due date approaching</p>
                <p className="text-xs text-muted-foreground">January 15, 2024</p>
              </div>
            </div>

            {invoiceStatus === 'paid' && (
              <div className="flex items-center gap-3 p-3 border rounded-lg bg-green-50">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-700">Payment marked as completed</p>
                  <p className="text-xs text-green-600">Just now</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}