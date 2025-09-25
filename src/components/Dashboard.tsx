import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Link } from 'react-router-dom';
import { 
  AlertTriangle, 
  DollarSign, 
  Package, 
  ShoppingCart,
  TrendingUp,
  Calendar,
  FileText
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    {
      title: "Today's Revenue",
      value: "$2,850.00",
      description: "42 transactions",
      icon: DollarSign,
      trend: "+12% from yesterday"
    },
    {
      title: "Low Stock Items",
      value: "8",
      description: "Items below threshold",
      icon: Package,
      trend: "Requires attention"
    },
    {
      title: "Expiring Soon",
      value: "15",
      description: "Items expire in 30 days",
      icon: AlertTriangle,
      trend: "5 expire this week"
    },
    {
      title: "Pending Invoices",
      value: "6",
      description: "$4,200 total due",
      icon: FileText,
      trend: "2 overdue"
    }
  ];

  const expiringItems = [
    { name: "Aspirin 500mg", scientific: "Acetylsalicylic Acid", expiry: "2024-01-15", days: 5 },
    { name: "Vitamin D3", scientific: "Cholecalciferol", expiry: "2024-01-20", days: 10 },
    { name: "Amoxicillin", scientific: "Amoxicillin Trihydrate", expiry: "2024-01-25", days: 15 },
  ];

  const recentSales = [
    { id: "TXN001", items: "Paracetamol, Vitamin C", amount: "$45.50", time: "2:30 PM" },
    { id: "TXN002", items: "Antibiotic Course", amount: "$120.00", time: "2:15 PM" },
    { id: "TXN003", items: "Cough Syrup, Lozenges", amount: "$32.75", time: "1:45 PM" },
  ];

  const upcomingPayments = [
    { supplier: "MedCorp Distributors", amount: "$1,850.00", due: "Jan 18, 2024" },
    { supplier: "PharmaTech Solutions", amount: "$920.00", due: "Jan 22, 2024" },
    { supplier: "Global Medicine Co.", amount: "$1,430.00", due: "Jan 25, 2024" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening at your pharmacy today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/pos">
              <Button className="w-full justify-start gap-2" variant="outline">
                <ShoppingCart className="h-4 w-4" />
                New Sale
              </Button>
            </Link>
            <Link to="/inventory">
              <Button className="w-full justify-start gap-2" variant="outline">
                <Package className="h-4 w-4" />
                Add Medicine
              </Button>
            </Link>
            <Link to="/invoices">
              <Button className="w-full justify-start gap-2" variant="outline">
                <FileText className="h-4 w-4" />
                New Invoice
              </Button>
            </Link>
            <Link to="/earnings">
              <Button className="w-full justify-start gap-2" variant="outline">
                <TrendingUp className="h-4 w-4" />
                View Reports
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expiring Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              Medicines Expiring Soon
            </CardTitle>
            <CardDescription>Items that need attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expiringItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.scientific}</p>
                    <p className="text-xs text-muted-foreground">Expires: {item.expiry}</p>
                  </div>
                  <Badge variant={item.days <= 7 ? "destructive" : "secondary"}>
                    {item.days} days
                  </Badge>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/expiry-alerts">
                <Button variant="outline" className="w-full">View All Alerts</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-green-500" />
              Recent Sales
            </CardTitle>
            <CardDescription>Latest transactions today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSales.map((sale, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{sale.id}</p>
                    <p className="text-sm text-muted-foreground">{sale.items}</p>
                    <p className="text-xs text-muted-foreground">{sale.time}</p>
                  </div>
                  <div className="font-medium text-green-600">{sale.amount}</div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/daily-sales">
                <Button variant="outline" className="w-full">View All Sales</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Payments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-blue-500" />
              Upcoming Invoice Payments
            </CardTitle>
            <CardDescription>Supplier payments due soon</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingPayments.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{payment.supplier}</p>
                    <p className="text-sm text-muted-foreground">Due: {payment.due}</p>
                  </div>
                  <div className="font-medium text-red-600">{payment.amount}</div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/collections">
                <Button variant="outline" className="w-full">View All Collections</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}