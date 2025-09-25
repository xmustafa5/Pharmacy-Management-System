import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react';

interface Medicine {
  id: string;
  tradeName: string;
  scientificName: string;
  barcode: string;
  packPrice: number;
  stripPrice: number;
  expiryDate: string;
  stockQty: number;
  stripsPerPack: number;
  costPrice: number;
  bonusItems: number;
}

export function InventoryPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      tradeName: 'Panadol',
      scientificName: 'Paracetamol',
      barcode: '123456789012',
      packPrice: 15.50,
      stripPrice: 2.50,
      expiryDate: '2025-06-15',
      stockQty: 150,
      stripsPerPack: 6,
      costPrice: 12.00,
      bonusItems: 2
    },
    {
      id: '2',
      tradeName: 'Augmentin',
      scientificName: 'Amoxicillin + Clavulanic Acid',
      barcode: '123456789013',
      packPrice: 45.00,
      stripPrice: 7.50,
      expiryDate: '2024-12-20',
      stockQty: 75,
      stripsPerPack: 6,
      costPrice: 38.00,
      bonusItems: 0
    },
    {
      id: '3',
      tradeName: 'Brufen',
      scientificName: 'Ibuprofen',
      barcode: '123456789014',
      packPrice: 18.00,
      stripPrice: 3.00,
      expiryDate: '2024-03-10',
      stockQty: 25,
      stripsPerPack: 6,
      costPrice: 14.50,
      bonusItems: 1
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [expiryFilter, setExpiryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);

  const [formData, setFormData] = useState({
    tradeName: '',
    scientificName: '',
    barcode: '',
    packPrice: '',
    costPrice: '',
    stripsPerPack: '',
    bonusItems: '',
    expiryDate: ''
  });

  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.tradeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medicine.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesExpiry = expiryFilter === 'all' || 
                         (expiryFilter === 'expiring' && new Date(medicine.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
    
    const matchesStock = stockFilter === 'all' ||
                        (stockFilter === 'low' && medicine.stockQty < 50) ||
                        (stockFilter === 'out' && medicine.stockQty === 0);

    return matchesSearch && matchesExpiry && matchesStock;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const stripPrice = parseFloat(formData.packPrice) / parseFloat(formData.stripsPerPack);
    
    const medicineData: Medicine = {
      id: editingMedicine?.id || Date.now().toString(),
      tradeName: formData.tradeName,
      scientificName: formData.scientificName,
      barcode: formData.barcode,
      packPrice: parseFloat(formData.packPrice),
      stripPrice: stripPrice,
      expiryDate: formData.expiryDate,
      stockQty: editingMedicine?.stockQty || 0,
      stripsPerPack: parseFloat(formData.stripsPerPack),
      costPrice: parseFloat(formData.costPrice),
      bonusItems: parseFloat(formData.bonusItems)
    };

    if (editingMedicine) {
      setMedicines(medicines.map(m => m.id === editingMedicine.id ? medicineData : m));
    } else {
      setMedicines([...medicines, medicineData]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      tradeName: '',
      scientificName: '',
      barcode: '',
      packPrice: '',
      costPrice: '',
      stripsPerPack: '',
      bonusItems: '',
      expiryDate: ''
    });
    setShowAddDialog(false);
    setEditingMedicine(null);
  };

  const handleEdit = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setFormData({
      tradeName: medicine.tradeName,
      scientificName: medicine.scientificName,
      barcode: medicine.barcode,
      packPrice: medicine.packPrice.toString(),
      costPrice: medicine.costPrice.toString(),
      stripsPerPack: medicine.stripsPerPack.toString(),
      bonusItems: medicine.bonusItems.toString(),
      expiryDate: medicine.expiryDate
    });
    setShowAddDialog(true);
  };

  const handleDelete = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) return { label: 'Out of Stock', variant: 'destructive' as const };
    if (quantity < 50) return { label: 'Low Stock', variant: 'secondary' as const };
    return { label: 'In Stock', variant: 'default' as const };
  };

  const getExpiryStatus = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) return { label: 'Expired', variant: 'destructive' as const };
    if (daysUntilExpiry <= 30) return { label: 'Expiring Soon', variant: 'secondary' as const };
    return { label: 'Good', variant: 'default' as const };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Inventory</h1>
          <p className="text-muted-foreground">Manage your medicine inventory</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingMedicine(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Medicine
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}</DialogTitle>
              <DialogDescription>
                {editingMedicine ? 'Update medicine information' : 'Enter the details for the new medicine'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tradeName">Trade Name</Label>
                  <Input
                    id="tradeName"
                    value={formData.tradeName}
                    onChange={(e) => setFormData({...formData, tradeName: e.target.value})}
                    placeholder="e.g., Panadol"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scientificName">Scientific Name</Label>
                  <Input
                    id="scientificName"
                    value={formData.scientificName}
                    onChange={(e) => setFormData({...formData, scientificName: e.target.value})}
                    placeholder="e.g., Paracetamol"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="barcode">Barcode</Label>
                <Input
                  id="barcode"
                  value={formData.barcode}
                  onChange={(e) => setFormData({...formData, barcode: e.target.value})}
                  placeholder="Enter barcode"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="costPrice">Cost Price ($)</Label>
                  <Input
                    id="costPrice"
                    type="number"
                    step="0.01"
                    value={formData.costPrice}
                    onChange={(e) => setFormData({...formData, costPrice: e.target.value})}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="packPrice">Pack Selling Price ($)</Label>
                  <Input
                    id="packPrice"
                    type="number"
                    step="0.01"
                    value={formData.packPrice}
                    onChange={(e) => setFormData({...formData, packPrice: e.target.value})}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stripsPerPack">Strips per Pack</Label>
                  <Input
                    id="stripsPerPack"
                    type="number"
                    value={formData.stripsPerPack}
                    onChange={(e) => setFormData({...formData, stripsPerPack: e.target.value})}
                    placeholder="6"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bonusItems">Bonus Items</Label>
                  <Input
                    id="bonusItems"
                    type="number"
                    value={formData.bonusItems}
                    onChange={(e) => setFormData({...formData, bonusItems: e.target.value})}
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by trade name or scientific name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={expiryFilter} onValueChange={setExpiryFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Expiry Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Items</SelectItem>
                  <SelectItem value="expiring">Expiring Soon</SelectItem>
                </SelectContent>
              </Select>
              <Select value={stockFilter} onValueChange={setStockFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Stock Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="low">Low Stock</SelectItem>
                  <SelectItem value="out">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trade Name</TableHead>
                <TableHead>Scientific Name</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead>Pack Price</TableHead>
                <TableHead>Strip Price</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Stock Qty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMedicines.map((medicine) => {
                const stockStatus = getStockStatus(medicine.stockQty);
                const expiryStatus = getExpiryStatus(medicine.expiryDate);
                
                return (
                  <TableRow key={medicine.id}>
                    <TableCell className="font-medium">{medicine.tradeName}</TableCell>
                    <TableCell>{medicine.scientificName}</TableCell>
                    <TableCell className="font-mono text-sm">{medicine.barcode}</TableCell>
                    <TableCell>${medicine.packPrice.toFixed(2)}</TableCell>
                    <TableCell>${medicine.stripPrice.toFixed(2)}</TableCell>
                    <TableCell>{medicine.expiryDate}</TableCell>
                    <TableCell>{medicine.stockQty}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <Badge variant={stockStatus.variant} className="text-xs">
                          {stockStatus.label}
                        </Badge>
                        <Badge variant={expiryStatus.variant} className="text-xs">
                          {expiryStatus.label}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(medicine)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(medicine.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredMedicines.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No medicines found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}