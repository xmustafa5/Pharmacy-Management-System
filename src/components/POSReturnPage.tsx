import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Search, RotateCcw, Receipt, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SaleItem {
  id: string;
  name: string;
  unit: 'pack' | 'strip';
  quantity: number;
  price: number;
  total: number;
}

interface Sale {
  id: string;
  receiptNo: string;
  date: string;
  time: string;
  items: SaleItem[];
  total: number;
  status: 'completed' | 'returned';
}

interface ReturnItem extends SaleItem {
  returnQuantity: number;
  returnTotal: number;
}

export function POSReturnPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [returnItems, setReturnItems] = useState<ReturnItem[]>([]);
  const [searchDate, setSearchDate] = useState('');

  // Mock sales data
  const [sales] = useState<Sale[]>([
    {
      id: '1',
      receiptNo: 'RCP-001',
      date: '2024-01-10',
      time: '10:30 AM',
      total: 75.50,
      status: 'completed',
      items: [
        { id: '1', name: 'Panadol (Paracetamol)', unit: 'pack', quantity: 2, price: 15.50, total: 31.00 },
        { id: '2', name: 'Brufen (Ibuprofen)', unit: 'strip', quantity: 3, price: 3.00, total: 9.00 },
        { id: '3', name: 'Vitamin D3', unit: 'pack', quantity: 1, price: 12.50, total: 12.50 }
      ]
    },
    {
      id: '2',
      receiptNo: 'RCP-002',
      date: '2024-01-10',
      time: '11:15 AM',
      total: 120.00,
      status: 'completed',
      items: [
        { id: '4', name: 'Augmentin (Amoxicillin)', unit: 'pack', quantity: 2, price: 45.00, total: 90.00 },
        { id: '5', name: 'Cough Syrup', unit: 'pack', quantity: 1, price: 25.00, total: 25.00 }
      ]
    },
    {
      id: '3',
      receiptNo: 'RCP-003',
      date: '2024-01-09',
      time: '2:45 PM',
      total: 45.75,
      status: 'returned',
      items: [
        { id: '6', name: 'Aspirin', unit: 'pack', quantity: 3, price: 12.25, total: 36.75 },
        { id: '7', name: 'Lozenges', unit: 'strip', quantity: 3, price: 3.00, total: 9.00 }
      ]
    }
  ]);

  const filteredSales = sales.filter(sale => {
    const matchesReceipt = sale.receiptNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !searchDate || sale.date === searchDate;
    return matchesReceipt && matchesDate && sale.status === 'completed';
  });

  const selectSale = (sale: Sale) => {
    setSelectedSale(sale);
    setReturnItems(sale.items.map(item => ({
      ...item,
      returnQuantity: 0,
      returnTotal: 0
    })));
  };

  const updateReturnQuantity = (itemId: string, quantity: number) => {
    setReturnItems(returnItems.map(item => {
      if (item.id === itemId) {
        const maxQuantity = item.quantity;
        const returnQuantity = Math.min(Math.max(0, quantity), maxQuantity);
        const returnTotal = returnQuantity * item.price;
        return { ...item, returnQuantity, returnTotal };
      }
      return item;
    }));
  };

  const processReturn = () => {
    const itemsToReturn = returnItems.filter(item => item.returnQuantity > 0);
    
    if (itemsToReturn.length === 0) {
      toast.error('Please select items to return');
      return;
    }

    const refundAmount = itemsToReturn.reduce((sum, item) => sum + item.returnTotal, 0);
    
    // Reset form
    setSelectedSale(null);
    setReturnItems([]);
    setSearchTerm('');
    
    toast.success(`Return processed! Refund amount: $${refundAmount.toFixed(2)}`);
  };

  const totalRefund = returnItems.reduce((sum, item) => sum + item.returnTotal, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        {selectedSale && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setSelectedSale(null)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        )}
        <div className="flex-1">
          <h1>Process Return</h1>
          <p className="text-muted-foreground">
            {selectedSale ? `Processing return for ${selectedSale.receiptNo}` : 'Search for a sale to process returns'}
          </p>
        </div>
      </div>

      {!selectedSale ? (
        /* Search Interface */
        <div className="space-y-6">
          {/* Search Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                Find Sale
              </CardTitle>
              <CardDescription>Search by receipt number or date to find the sale</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="receipt">Receipt Number</Label>
                  <Input
                    id="receipt"
                    placeholder="Enter receipt number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Sale Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
              <CardDescription>Select a sale to process returns</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Receipt No.</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell className="font-medium">{sale.receiptNo}</TableCell>
                      <TableCell>{sale.date}</TableCell>
                      <TableCell>{sale.time}</TableCell>
                      <TableCell>{sale.items.length} items</TableCell>
                      <TableCell>${sale.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant={sale.status === 'completed' ? 'default' : 'secondary'}>
                          {sale.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          onClick={() => selectSale(sale)}
                          disabled={sale.status !== 'completed'}
                        >
                          <RotateCcw className="h-3 w-3 mr-1" />
                          Return
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {filteredSales.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No sales found matching your criteria.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Return Processing Interface */
        <div className="space-y-6">
          {/* Sale Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-4 w-4" />
                Sale Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Receipt No.</p>
                  <p className="font-medium">{selectedSale.receiptNo}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedSale.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedSale.time}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Original Total</p>
                  <p className="font-medium">${selectedSale.total.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Items */}
          <Card>
            <CardHeader>
              <CardTitle>Select Items to Return</CardTitle>
              <CardDescription>Choose the items and quantities to return</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Original Qty</TableHead>
                    <TableHead>Return Qty</TableHead>
                    <TableHead>Unit Price</TableHead>
                    <TableHead>Refund Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {returnItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {item.unit === 'pack' ? 'Pack' : 'Strip'}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateReturnQuantity(item.id, item.returnQuantity - 1)}
                            disabled={item.returnQuantity <= 0}
                          >
                            -
                          </Button>
                          <span className="w-12 text-center">{item.returnQuantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateReturnQuantity(item.id, item.returnQuantity + 1)}
                            disabled={item.returnQuantity >= item.quantity}
                          >
                            +
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                      <TableCell className="font-medium">
                        ${item.returnTotal.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Return Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Return Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Items to Return:</span>
                  <span>{returnItems.filter(item => item.returnQuantity > 0).length} items</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center text-lg font-medium">
                  <span>Total Refund:</span>
                  <span>${totalRefund.toFixed(2)}</span>
                </div>
                <Button 
                  className="w-full gap-2" 
                  size="lg"
                  onClick={processReturn}
                  disabled={totalRefund === 0}
                >
                  <RotateCcw className="h-4 w-4" />
                  Process Return
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}