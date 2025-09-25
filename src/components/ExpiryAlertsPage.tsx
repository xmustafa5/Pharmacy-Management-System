import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { AlertTriangle, Clock, XCircle } from 'lucide-react';

interface ExpiryItem {
  id: string;
  tradeName: string;
  scientificName: string;
  batchExpiry: string;
  quantityRemaining: number;
  status: 'expired' | 'expiring-soon' | 'warning';
}

export function ExpiryAlertsPage() {
  const [daysFilter, setDaysFilter] = useState('30');

  const expiryItems: ExpiryItem[] = [
    {
      id: '1',
      tradeName: 'Brufen',
      scientificName: 'Ibuprofen',
      batchExpiry: '2024-01-10',
      quantityRemaining: 25,
      status: 'expired'
    },
    {
      id: '2',
      tradeName: 'Aspirin',
      scientificName: 'Acetylsalicylic Acid',
      batchExpiry: '2024-01-15',
      quantityRemaining: 40,
      status: 'expiring-soon'
    },
    {
      id: '3',
      tradeName: 'Vitamin D3',
      scientificName: 'Cholecalciferol',
      batchExpiry: '2024-01-20',
      quantityRemaining: 60,
      status: 'expiring-soon'
    },
    {
      id: '4',
      tradeName: 'Amoxicillin',
      scientificName: 'Amoxicillin Trihydrate',
      batchExpiry: '2024-01-25',
      quantityRemaining: 35,
      status: 'expiring-soon'
    },
    {
      id: '5',
      tradeName: 'Cephalexin',
      scientificName: 'Cephalexin Monohydrate',
      batchExpiry: '2024-02-05',
      quantityRemaining: 50,
      status: 'warning'
    },
    {
      id: '6',
      tradeName: 'Omeprazole',
      scientificName: 'Omeprazole Magnesium',
      batchExpiry: '2024-02-15',
      quantityRemaining: 80,
      status: 'warning'
    }
  ];

  const getDaysUntilExpiry = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  const filteredItems = expiryItems.filter(item => {
    const daysUntilExpiry = getDaysUntilExpiry(item.batchExpiry);
    const filterDays = parseInt(daysFilter);
    return daysUntilExpiry <= filterDays;
  });

  const getStatusInfo = (status: string, expiryDate: string) => {
    const daysUntilExpiry = getDaysUntilExpiry(expiryDate);
    
    if (daysUntilExpiry < 0) {
      return {
        label: 'Expired',
        variant: 'destructive' as const,
        icon: XCircle,
        description: `Expired ${Math.abs(daysUntilExpiry)} days ago`
      };
    } else if (daysUntilExpiry <= 7) {
      return {
        label: 'Expires This Week',
        variant: 'destructive' as const,
        icon: AlertTriangle,
        description: `Expires in ${daysUntilExpiry} days`
      };
    } else if (daysUntilExpiry <= 30) {
      return {
        label: 'Expiring Soon',
        variant: 'secondary' as const,
        icon: AlertTriangle,
        description: `Expires in ${daysUntilExpiry} days`
      };
    } else {
      return {
        label: 'Warning',
        variant: 'outline' as const,
        icon: Clock,
        description: `Expires in ${daysUntilExpiry} days`
      };
    }
  };

  const getStatsForFilter = (days: number) => {
    return expiryItems.filter(item => getDaysUntilExpiry(item.batchExpiry) <= days).length;
  };

  const expiredCount = expiryItems.filter(item => getDaysUntilExpiry(item.batchExpiry) < 0).length;
  const expiringThisWeekCount = expiryItems.filter(item => {
    const days = getDaysUntilExpiry(item.batchExpiry);
    return days >= 0 && days <= 7;
  }).length;
  const expiringThisMonthCount = expiryItems.filter(item => {
    const days = getDaysUntilExpiry(item.batchExpiry);
    return days >= 0 && days <= 30;
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1>Expiry Alerts</h1>
        <p className="text-muted-foreground">Monitor medicines approaching expiry dates</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Expired</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{expiredCount}</div>
            <p className="text-xs text-muted-foreground">Items already expired</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">This Week</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{expiringThisWeekCount}</div>
            <p className="text-xs text-muted-foreground">Expire within 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">This Month</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{expiringThisMonthCount}</div>
            <p className="text-xs text-muted-foreground">Expire within 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium">Show items expiring within:</label>
            <Select value={daysFilter} onValueChange={setDaysFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 days</SelectItem>
                <SelectItem value="30">30 days</SelectItem>
                <SelectItem value="60">60 days</SelectItem>
                <SelectItem value="90">90 days</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground">
              {getStatsForFilter(parseInt(daysFilter))} items found
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expiry Table */}
      <Card>
        <CardHeader>
          <CardTitle>Expiry Alerts</CardTitle>
          <CardDescription>
            Items expiring within {daysFilter} days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trade Name</TableHead>
                <TableHead>Scientific Name</TableHead>
                <TableHead>Batch Expiry Date</TableHead>
                <TableHead>Quantity Remaining</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Days Until Expiry</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => {
                const statusInfo = getStatusInfo(item.status, item.batchExpiry);
                const daysUntilExpiry = getDaysUntilExpiry(item.batchExpiry);
                const Icon = statusInfo.icon;
                
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.tradeName}</TableCell>
                    <TableCell>{item.scientificName}</TableCell>
                    <TableCell>{item.batchExpiry}</TableCell>
                    <TableCell>{item.quantityRemaining} strips</TableCell>
                    <TableCell>
                      <Badge variant={statusInfo.variant} className="flex items-center gap-1 w-fit">
                        <Icon className="h-3 w-3" />
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className={`font-medium ${daysUntilExpiry < 0 ? 'text-red-600' : daysUntilExpiry <= 7 ? 'text-orange-600' : 'text-yellow-600'}`}>
                          {daysUntilExpiry < 0 ? `${Math.abs(daysUntilExpiry)} days ago` : `${daysUntilExpiry} days`}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {statusInfo.description}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No items found expiring within {daysFilter} days.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}