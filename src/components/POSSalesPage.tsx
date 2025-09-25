import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Plus, Minus, Trash2, ShoppingCart, Scan, Receipt } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Medicine {
  id: string;
  tradeName: string;
  scientificName: string;
  barcode: string;
  packPrice: number;
  stripPrice: number;
  stockQty: number;
  stripsPerPack: number;
}

interface CartItem {
  medicine: Medicine;
  quantity: number;
  unit: 'pack' | 'strip';
  total: number;
}

export function POSSalesPage() {
  const [medicines] = useState<Medicine[]>([
    {
      id: '1',
      tradeName: 'Panadol',
      scientificName: 'Paracetamol',
      barcode: '123456789012',
      packPrice: 15.50,
      stripPrice: 2.50,
      stockQty: 150,
      stripsPerPack: 6
    },
    {
      id: '2',
      tradeName: 'Augmentin',
      scientificName: 'Amoxicillin + Clavulanic Acid',
      barcode: '123456789013',
      packPrice: 45.00,
      stripPrice: 7.50,
      stockQty: 75,
      stripsPerPack: 6
    },
    {
      id: '3',
      tradeName: 'Brufen',
      scientificName: 'Ibuprofen',
      barcode: '123456789014',
      packPrice: 18.00,
      stripPrice: 3.00,
      stockQty: 25,
      stripsPerPack: 6
    }
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const frequentItems = medicines.slice(0, 6);

  const addToCart = (medicine: Medicine, unit: 'pack' | 'strip' = 'pack') => {
    const price = unit === 'pack' ? medicine.packPrice : medicine.stripPrice;
    const existingItem = cart.find(item => 
      item.medicine.id === medicine.id && item.unit === unit
    );

    if (existingItem) {
      updateQuantity(medicine.id, unit, existingItem.quantity + 1);
    } else {
      const newItem: CartItem = {
        medicine,
        quantity: 1,
        unit,
        total: price
      };
      setCart([...cart, newItem]);
    }
  };

  const updateQuantity = (medicineId: string, unit: 'pack' | 'strip', newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(medicineId, unit);
      return;
    }

    setCart(cart.map(item => {
      if (item.medicine.id === medicineId && item.unit === unit) {
        const price = item.unit === 'pack' ? item.medicine.packPrice : item.medicine.stripPrice;
        return {
          ...item,
          quantity: newQuantity,
          total: price * newQuantity
        };
      }
      return item;
    }));
  };

  const removeFromCart = (medicineId: string, unit: 'pack' | 'strip') => {
    setCart(cart.filter(item => !(item.medicine.id === medicineId && item.unit === unit)));
  };

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const medicine = medicines.find(m => m.barcode === barcodeInput);
    if (medicine) {
      addToCart(medicine);
      setBarcodeInput('');
      toast.success(`${medicine.tradeName} added to cart`);
    } else {
      toast.error('Product not found');
    }
  };

  const completeSale = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.total, 0);
    const transactionId = `TXN${Date.now()}`;
    
    // Clear cart
    setCart([]);
    
    toast.success(`Sale completed! Transaction ID: ${transactionId}`);
  };

  const filteredMedicines = medicines.filter(medicine =>
    medicine.tradeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      {/* Left Panel - Product Selection */}
      <div className="lg:col-span-2 space-y-6 overflow-auto">
        <div>
          <h1>Point of Sale</h1>
          <p className="text-muted-foreground">Process customer sales and transactions</p>
        </div>

        {/* Barcode Scanner */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scan className="h-4 w-4" />
              Barcode Scanner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
              <Input
                placeholder="Scan or enter barcode..."
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">Add</Button>
            </form>
          </CardContent>
        </Card>

        {/* Quick Access Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Frequent Items</CardTitle>
            <CardDescription>Quick access to commonly sold medicines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {frequentItems.map((medicine) => (
                <Button
                  key={medicine.id}
                  variant="outline"
                  className="h-auto p-3 flex flex-col items-start gap-1"
                  onClick={() => addToCart(medicine)}
                >
                  <span className="font-medium text-sm">{medicine.tradeName}</span>
                  <span className="text-xs text-muted-foreground">{medicine.scientificName}</span>
                  <span className="text-sm font-medium">${medicine.packPrice}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Medicine Search */}
        <Card>
          <CardHeader>
            <CardTitle>Search Medicines</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-4"
            />
            <div className="max-h-60 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead>Pack Price</TableHead>
                    <TableHead>Strip Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMedicines.map((medicine) => (
                    <TableRow key={medicine.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{medicine.tradeName}</p>
                          <p className="text-sm text-muted-foreground">{medicine.scientificName}</p>
                        </div>
                      </TableCell>
                      <TableCell>${medicine.packPrice.toFixed(2)}</TableCell>
                      <TableCell>${medicine.stripPrice.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant={medicine.stockQty < 50 ? 'secondary' : 'default'}>
                          {medicine.stockQty}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            onClick={() => addToCart(medicine, 'pack')}
                          >
                            Pack
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => addToCart(medicine, 'strip')}
                          >
                            Strip
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel - Cart */}
      <div className="space-y-6">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              Sale Cart
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            {/* Cart Items */}
            <div className="flex-1 space-y-3 mb-4">
              {cart.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  Cart is empty
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={`${item.medicine.id}-${item.unit}`} className="border rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.medicine.tradeName}</p>
                        <p className="text-xs text-muted-foreground">{item.medicine.scientificName}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {item.unit === 'pack' ? 'Pack' : 'Strip'}
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFromCart(item.medicine.id, item.unit)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.medicine.id, item.unit, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.medicine.id, item.unit, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-medium">${item.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Totals */}
            {cart.length > 0 && (
              <>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (8%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </>
            )}

            {/* Complete Sale Button */}
            <Button 
              className="w-full mt-4 gap-2" 
              size="lg"
              onClick={completeSale}
              disabled={cart.length === 0}
            >
              <Receipt className="h-4 w-4" />
              Complete Sale
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}