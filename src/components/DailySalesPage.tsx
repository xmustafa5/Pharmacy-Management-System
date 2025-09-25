import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Calendar, ShoppingCart, DollarSign, TrendingUp, Clock, Receipt } from 'lucide-react';

interface SaleTransaction {
  id: string;
  transactionId: string;
  items: {
    name: string;
    quantity: number;
    unit: 'pack' | 'strip';
    price: number;
  }[];
  totalRevenue: number;
  time: string;
  paymentMethod: 'cash' | 'card' | 'digital';
  customerType: 'walk-in' | 'regular' | 'prescription';
}

export function DailySalesPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Mock sales data for today
  const [salesData] = useState<SaleTransaction[]>([
    {
      id: '1',
      transactionId: 'TXN001',
      items: [
        { name: 'Panadol (Paracetamol)', quantity: 2, unit: 'pack', price: 15.50 },
        { name: 'Vitamin C', quantity: 1, unit: 'pack', price: 12.00 }
      ],
      totalRevenue: 43.00,
      time: '08:30 AM',
      paymentMethod: 'cash',
      customerType: 'walk-in'
    },
    {
      id: '2',
      transactionId: 'TXN002',
      items: [
        { name: 'Augmentin (Amoxicillin)', quantity: 1, unit: 'pack', price: 45.00 },
        { name: 'Probiotics', quantity: 2, unit: 'strip', price: 8.50 }
      ],
      totalRevenue: 62.00,
      time: '09:15 AM',
      paymentMethod: 'card',
      customerType: 'prescription'
    },
    {
      id: '3',
      transactionId: 'TXN003',
      items: [
        { name: 'Brufen (Ibuprofen)', quantity: 3, unit: 'strip', price: 3.00 }
      ],
      totalRevenue: 9.00,
      time: '10:00 AM',
      paymentMethod: 'cash',
      customerType: 'walk-in'
    },
    {
      id: '4',
      transactionId: 'TXN004',
      items: [
        { name: 'Multivitamins', quantity: 1, unit: 'pack', price: 25.00 },
        { name: 'Omega-3', quantity: 1, unit: 'pack', price: 35.00 },
        { name: 'Cough Syrup', quantity: 1, unit: 'pack', price: 18.50 }
      ],
      totalRevenue: 78.50,
      time: '11:30 AM',
      paymentMethod: 'digital',
      customerType: 'regular'
    },
    {
      id: '5',
      transactionId: 'TXN005',
      items: [
        { name: 'Aspirin', quantity: 1, unit: 'pack', price: 12.25 },
        { name: 'Band-aids', quantity: 2, unit: 'pack', price: 5.50 }
      ],
      totalRevenue: 23.25,
      time: '12:45 PM',
      paymentMethod: 'cash',
      customerType: 'walk-in'
    },
    {
      id: '6',
      transactionId: 'TXN006',
      items: [
        { name: 'Blood pressure medication', quantity: 1, unit: 'pack', price: 65.00 },
        { name: 'Diabetes test strips', quantity: 1, unit: 'pack', price: 45.00 }
      ],
      totalRevenue: 110.00,
      time: '01:20 PM',
      paymentMethod: 'card',
      customerType: 'prescription'
    },
    {
      id: '7',
      transactionId: 'TXN007',
      items: [
        { name: 'Throat lozenges', quantity: 4, unit: 'strip', price: 3.00 },
        { name: 'Nasal spray', quantity: 1, unit: 'pack', price: 15.75 }
      ],
      totalRevenue: 27.75,
      time: '02:10 PM',
      paymentMethod: 'cash',
      customerType: 'walk-in'
    },
    {
      id: '8',
      transactionId: 'TXN008',
      items: [
        { name: 'Antacid', quantity: 2, unit: 'pack', price: 14.50 },
        { name: 'Digestive enzymes', quantity: 1, unit: 'pack', price: 22.00 }
      ],
      totalRevenue: 51.00,
      time: '03:30 PM',
      paymentMethod: 'digital',
      customerType: 'regular'
    },
    {
      id: '9',
      transactionId: 'TXN009',
      items: [
        { name: 'Eye drops', quantity: 1, unit: 'pack', price: 18.00 }
      ],
      totalRevenue: 18.00,
      time: '04:15 PM',
      paymentMethod: 'cash',
      customerType: 'walk-in'
    },
    {
      id: '10',
      transactionId: 'TXN010',
      items: [
        { name: 'Allergy medication', quantity: 1, unit: 'pack', price: 28.50 },
        { name: 'Saline solution', quantity: 2, unit: 'pack', price: 8.75 }
      ],
      totalRevenue: 46.00,
      time: '05:00 PM',
      paymentMethod: 'card',
      customerType: 'prescription'
    }
  ]);

  const totalRevenue = salesData.reduce((sum, sale) => sum + sale.totalRevenue, 0);
  const totalTransactions = salesData.length;
  const averageTransactionValue = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;
  const totalItemsSold = salesData.reduce((sum, sale) => 
    sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
  );

  // Calculate payment method breakdown
  const paymentBreakdown = salesData.reduce((acc, sale) => {
    acc[sale.paymentMethod] = (acc[sale.paymentMethod] || 0) + sale.totalRevenue;
    return acc;
  }, {} as Record<string, number>);

  // Calculate customer type breakdown
  const customerBreakdown = salesData.reduce((acc, sale) => {
    acc[sale.customerType] = (acc[sale.customerType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'cash': return '💵';
      case 'card': return '💳';
      case 'digital': return '📱';
      default: return '💰';
    }
  };

  const getCustomerTypeBadge = (type: string) => {
    switch (type) {
      case 'walk-in': return { label: 'Walk-in', variant: 'secondary' as const };
      case 'regular': return { label: 'Regular', variant: 'default' as const };
      case 'prescription': return { label: 'Prescription', variant: 'outline' as const };
      default: return { label: 'Unknown', variant: 'secondary' as const };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Daily Sales</h1>
          <p className="text-muted-foreground">View sales transactions for {formatDate(selectedDate)}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Select Date</Label>
            <Input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-40"
            />
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">From {totalTransactions} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Transactions</CardTitle>
            <ShoppingCart className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalTransactions}</div>
            <p className="text-xs text-muted-foreground">Sales completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Average Sale</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{formatCurrency(averageTransactionValue)}</div>
            <p className="text-xs text-muted-foreground">Per transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Items Sold</CardTitle>
            <Receipt className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{totalItemsSold}</div>
            <p className="text-xs text-muted-foreground">Total units</p>
          </CardContent>
        </Card>
      </div>

      {/* Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Revenue breakdown by payment method</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(paymentBreakdown).map(([method, amount]) => (
                <div key={method} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{getPaymentMethodIcon(method)}</span>
                    <span className="font-medium capitalize">{method}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(amount)}</p>
                    <p className="text-xs text-muted-foreground">
                      {((amount / totalRevenue) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Types */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Types</CardTitle>
            <CardDescription>Transaction count by customer type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(customerBreakdown).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant={getCustomerTypeBadge(type).variant}>
                      {getCustomerTypeBadge(type).label}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{count} transactions</p>
                    <p className="text-xs text-muted-foreground">
                      {((count / totalTransactions) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Sales Transactions
          </CardTitle>
          <CardDescription>Detailed list of all sales for the selected date</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Items Sold</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Customer Type</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salesData.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.transactionId}</TableCell>
                  <TableCell>{transaction.time}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {transaction.items.map((item, index) => (
                        <div key={index} className="text-sm">
                          <span>{item.name}</span>
                          <span className="text-muted-foreground ml-2">
                            ({item.quantity} {item.unit})
                          </span>
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-green-600">
                    {formatCurrency(transaction.totalRevenue)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{getPaymentMethodIcon(transaction.paymentMethod)}</span>
                      <span className="capitalize">{transaction.paymentMethod}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getCustomerTypeBadge(transaction.customerType).variant}>
                      {getCustomerTypeBadge(transaction.customerType).label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">
                      <Receipt className="h-3 w-3 mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {salesData.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No sales recorded for {formatDate(selectedDate)}.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Total Revenue Footer */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">Total Revenue for {formatDate(selectedDate)}</p>
            <p className="text-4xl font-bold text-green-600 mt-2">{formatCurrency(totalRevenue)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              From {totalTransactions} transactions • {totalItemsSold} items sold
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}