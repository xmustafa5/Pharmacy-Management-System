import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, Calendar, Download, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface EarningsData {
  date: string;
  totalRevenue: number;
  totalCost: number;
  profit: number;
  profitMargin: number;
  transactions: number;
}

export function EarningsReportPage() {
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-01-10');
  const [reportType, setReportType] = useState('daily');

  // Mock earnings data
  const [earningsData] = useState<EarningsData[]>([
    {
      date: '2024-01-01',
      totalRevenue: 1250.00,
      totalCost: 875.00,
      profit: 375.00,
      profitMargin: 30.0,
      transactions: 28
    },
    {
      date: '2024-01-02',
      totalRevenue: 1580.50,
      totalCost: 1106.35,
      profit: 474.15,
      profitMargin: 30.0,
      transactions: 35
    },
    {
      date: '2024-01-03',
      totalRevenue: 2100.75,
      totalCost: 1470.53,
      profit: 630.22,
      profitMargin: 30.0,
      transactions: 42
    },
    {
      date: '2024-01-04',
      totalRevenue: 1890.25,
      totalCost: 1323.18,
      profit: 567.07,
      profitMargin: 30.0,
      transactions: 38
    },
    {
      date: '2024-01-05',
      totalRevenue: 2350.00,
      totalCost: 1645.00,
      profit: 705.00,
      profitMargin: 30.0,
      transactions: 45
    },
    {
      date: '2024-01-06',
      totalRevenue: 1675.50,
      totalCost: 1172.85,
      profit: 502.65,
      profitMargin: 30.0,
      transactions: 32
    },
    {
      date: '2024-01-07',
      totalRevenue: 1420.00,
      totalCost: 994.00,
      profit: 426.00,
      profitMargin: 30.0,
      transactions: 29
    },
    {
      date: '2024-01-08',
      totalRevenue: 2850.00,
      totalCost: 1995.00,
      profit: 855.00,
      profitMargin: 30.0,
      transactions: 52
    },
    {
      date: '2024-01-09',
      totalRevenue: 2200.75,
      totalCost: 1540.53,
      profit: 660.22,
      profitMargin: 30.0,
      transactions: 41
    },
    {
      date: '2024-01-10',
      totalRevenue: 1950.25,
      totalCost: 1365.18,
      profit: 585.07,
      profitMargin: 30.0,
      transactions: 37
    }
  ]);

  const filteredData = earningsData.filter(item => {
    return item.date >= startDate && item.date <= endDate;
  });

  const totalRevenue = filteredData.reduce((sum, item) => sum + item.totalRevenue, 0);
  const totalCost = filteredData.reduce((sum, item) => sum + item.totalCost, 0);
  const totalProfit = filteredData.reduce((sum, item) => sum + item.profit, 0);
  const totalTransactions = filteredData.reduce((sum, item) => sum + item.transactions, 0);
  const averageMargin = filteredData.length > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const exportReport = () => {
    // Mock export functionality
    console.log('Exporting report for period:', startDate, 'to', endDate);
  };

  const chartData = filteredData.map(item => ({
    date: formatDate(item.date),
    revenue: item.totalRevenue,
    cost: item.totalCost,
    profit: item.profit
  }));

  const profitTrend = filteredData.length >= 2 ? 
    ((filteredData[filteredData.length - 1].profit - filteredData[0].profit) / filteredData[0].profit) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Earnings Report</h1>
          <p className="text-muted-foreground">Analyze revenue, costs, and profitability</p>
        </div>
        <Button onClick={exportReport} className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full">Generate Report</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">{totalTransactions} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(totalCost)}</div>
            <p className="text-xs text-muted-foreground">Cost of goods sold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalProfit)}</div>
            <div className="flex items-center gap-1 text-xs">
              {profitTrend >= 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={profitTrend >= 0 ? 'text-green-600' : 'text-red-600'}>
                {Math.abs(profitTrend).toFixed(1)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Profit Margin</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{averageMargin.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Average margin</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Cost Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Cost Trend</CardTitle>
            <CardDescription>Daily comparison of revenue and costs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Revenue"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cost" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    name="Cost"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Profit Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Profit</CardTitle>
            <CardDescription>Profit earned each day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Bar dataKey="profit" fill="#3b82f6" name="Profit" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Earnings Breakdown</CardTitle>
          <CardDescription>Day-by-day financial performance</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Total Revenue</TableHead>
                <TableHead>Total Cost</TableHead>
                <TableHead>Profit</TableHead>
                <TableHead>Profit Margin</TableHead>
                <TableHead>Transactions</TableHead>
                <TableHead>Avg per Transaction</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.date}>
                  <TableCell className="font-medium">
                    {new Date(item.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="text-green-600 font-medium">
                    {formatCurrency(item.totalRevenue)}
                  </TableCell>
                  <TableCell className="text-red-600">
                    {formatCurrency(item.totalCost)}
                  </TableCell>
                  <TableCell className="text-blue-600 font-medium">
                    {formatCurrency(item.profit)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.profitMargin >= 25 ? 'default' : 'secondary'}>
                      {item.profitMargin.toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell>{item.transactions}</TableCell>
                  <TableCell>
                    {formatCurrency(item.totalRevenue / item.transactions)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No data available for the selected date range.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Footer */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Total Days</p>
              <p className="text-2xl font-bold">{filteredData.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average Daily Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                {filteredData.length > 0 ? formatCurrency(totalRevenue / filteredData.length) : '$0.00'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average Daily Profit</p>
              <p className="text-2xl font-bold text-blue-600">
                {filteredData.length > 0 ? formatCurrency(totalProfit / filteredData.length) : '$0.00'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}