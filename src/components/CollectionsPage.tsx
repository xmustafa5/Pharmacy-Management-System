import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { DollarSign, Building2, FileText, AlertTriangle, Search } from 'lucide-react';

interface SupplierCollection {
  id: string;
  supplierName: string;
  totalOutstanding: number;
  numberOfInvoices: number;
  nextDueDate: string;
  overdue: number;
  status: 'current' | 'overdue' | 'critical';
  paymentTerms: string;
  lastPayment: string;
  invoices: {
    id: string;
    invoiceNo: string;
    amount: number;
    dueDate: string;
    status: 'pending' | 'overdue';
  }[];
}

export function CollectionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierCollection | null>(null);

  const [collections] = useState<SupplierCollection[]>([
    {
      id: '1',
      supplierName: 'MedCorp Distributors',
      totalOutstanding: 3200.00,
      numberOfInvoices: 3,
      nextDueDate: '2024-01-18',
      overdue: 0,
      status: 'current',
      paymentTerms: 'Net 30',
      lastPayment: '2024-01-05',
      invoices: [
        { id: '1', invoiceNo: 'INV-2024-001', amount: 1850.00, dueDate: '2024-01-18', status: 'pending' },
        { id: '2', invoiceNo: 'INV-2024-005', amount: 750.00, dueDate: '2024-01-25', status: 'pending' },
        { id: '3', invoiceNo: 'INV-2024-008', amount: 600.00, dueDate: '2024-02-01', status: 'pending' }
      ]
    },
    {
      id: '2',
      supplierName: 'PharmaTech Solutions',
      totalOutstanding: 1540.00,
      numberOfInvoices: 2,
      nextDueDate: '2024-01-15',
      overdue: 620.00,
      status: 'overdue',
      paymentTerms: 'Net 15',
      lastPayment: '2023-12-20',
      invoices: [
        { id: '4', invoiceNo: 'INV-2024-002', amount: 920.00, dueDate: '2024-01-22', status: 'pending' },
        { id: '5', invoiceNo: 'INV-2023-045', amount: 620.00, dueDate: '2024-01-15', status: 'overdue' }
      ]
    },
    {
      id: '3',
      supplierName: 'Global Medicine Co.',
      totalOutstanding: 2850.00,
      numberOfInvoices: 4,
      nextDueDate: '2024-01-12',
      overdue: 1200.00,
      status: 'critical',
      paymentTerms: 'Net 20',
      lastPayment: '2023-12-10',
      invoices: [
        { id: '6', invoiceNo: 'INV-2024-003', amount: 1430.00, dueDate: '2024-01-25', status: 'pending' },
        { id: '7', invoiceNo: 'INV-2023-042', amount: 800.00, dueDate: '2024-01-12', status: 'overdue' },
        { id: '8', invoiceNo: 'INV-2023-038', amount: 400.00, dueDate: '2024-01-08', status: 'overdue' },
        { id: '9', invoiceNo: 'INV-2023-035', amount: 220.00, dueDate: '2024-01-05', status: 'overdue' }
      ]
    },
    {
      id: '4',
      supplierName: 'HealthCare Supplies Ltd.',
      totalOutstanding: 890.00,
      numberOfInvoices: 1,
      nextDueDate: '2024-01-30',
      overdue: 0,
      status: 'current',
      paymentTerms: 'Net 45',
      lastPayment: '2024-01-01',
      invoices: [
        { id: '10', invoiceNo: 'INV-2024-004', amount: 890.00, dueDate: '2024-01-30', status: 'pending' }
      ]
    }
  ]);

  const filteredCollections = collections.filter(collection => {
    const matchesSearch = collection.supplierName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || collection.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalOutstanding = collections.reduce((sum, c) => sum + c.totalOutstanding, 0);
  const totalOverdue = collections.reduce((sum, c) => sum + c.overdue, 0);
  const currentCollections = collections.filter(c => c.status === 'current').length;
  const overdueCollections = collections.filter(c => c.status === 'overdue').length;
  const criticalCollections = collections.filter(c => c.status === 'critical').length;

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'current':
        return { label: 'Current', variant: 'default' as const, color: 'text-green-600' };
      case 'overdue':
        return { label: 'Overdue', variant: 'secondary' as const, color: 'text-orange-600' };
      case 'critical':
        return { label: 'Critical', variant: 'destructive' as const, color: 'text-red-600' };
      default:
        return { label: 'Unknown', variant: 'outline' as const, color: 'text-gray-600' };
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1>Collections Overview</h1>
        <p className="text-muted-foreground">Monitor supplier payments and outstanding balances</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Outstanding</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalOutstanding.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Across all suppliers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Overdue Amount</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${totalOverdue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Past due date</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Current Suppliers</CardTitle>
            <Building2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{currentCollections}</div>
            <p className="text-xs text-muted-foreground">Up to date</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Critical Cases</CardTitle>
            <FileText className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalCollections}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Status Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current</span>
                <span>{currentCollections} suppliers</span>
              </div>
              <Progress value={(currentCollections / collections.length) * 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overdue</span>
                <span>{overdueCollections} suppliers</span>
              </div>
              <Progress value={(overdueCollections / collections.length) * 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Critical</span>
                <span>{criticalCollections} suppliers</span>
              </div>
              <Progress value={(criticalCollections / collections.length) * 100} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by supplier name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="current">Current</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collections Table */}
      <Card>
        <CardHeader>
          <CardTitle>Supplier Collections</CardTitle>
          <CardDescription>Overview of all supplier payment statuses</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Total Outstanding</TableHead>
                <TableHead># Invoices</TableHead>
                <TableHead>Next Due Date</TableHead>
                <TableHead>Overdue Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCollections.map((collection) => {
                const statusInfo = getStatusInfo(collection.status);
                const daysUntilDue = getDaysUntilDue(collection.nextDueDate);
                
                return (
                  <TableRow key={collection.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{collection.supplierName}</p>
                        <p className="text-sm text-muted-foreground">
                          Terms: {collection.paymentTerms}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">${collection.totalOutstanding.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>{collection.numberOfInvoices}</TableCell>
                    <TableCell>
                      <div>
                        <p className={daysUntilDue < 0 ? 'text-red-600' : daysUntilDue <= 7 ? 'text-orange-600' : ''}>
                          {collection.nextDueDate}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                           daysUntilDue === 0 ? 'Due today' :
                           `${daysUntilDue} days`}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {collection.overdue > 0 ? (
                        <span className="font-medium text-red-600">
                          ${collection.overdue.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">$0.00</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusInfo.variant}>
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedSupplier(collection)}
                        >
                          View Details
                        </Button>
                        <Button size="sm">
                          Contact
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredCollections.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No suppliers found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Supplier Detail Modal */}
      {selectedSupplier && (
        <Card className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[80vh] overflow-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedSupplier.supplierName}</CardTitle>
                    <CardDescription>Detailed payment information</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedSupplier(null)}
                  >
                    Close
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Outstanding</p>
                    <p className="text-xl font-bold">${selectedSupplier.totalOutstanding.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Payment Terms</p>
                    <p className="font-medium">{selectedSupplier.paymentTerms}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last Payment</p>
                    <p className="font-medium">{selectedSupplier.lastPayment}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge variant={getStatusInfo(selectedSupplier.status).variant}>
                      {getStatusInfo(selectedSupplier.status).label}
                    </Badge>
                  </div>
                </div>

                {/* Invoice Breakdown */}
                <div>
                  <h4 className="font-medium mb-3">Outstanding Invoices</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice No.</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedSupplier.invoices.map((invoice) => (
                        <TableRow key={invoice.id}>
                          <TableCell className="font-medium">{invoice.invoiceNo}</TableCell>
                          <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                          <TableCell>{invoice.dueDate}</TableCell>
                          <TableCell>
                            <Badge variant={invoice.status === 'overdue' ? 'destructive' : 'secondary'}>
                              {invoice.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </Card>
      )}
    </div>
  );
}