import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Package, 
  AlertTriangle, 
  FileText, 
  ShoppingCart, 
  RotateCcw,
  DollarSign,
  TrendingUp,
  Calendar,
  Building2,
  LogOut,
  Pill
} from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Expiry Alerts', href: '/expiry-alerts', icon: AlertTriangle },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'POS Sales', href: '/pos', icon: ShoppingCart },
  { name: 'POS Returns', href: '/pos-return', icon: RotateCcw },
  { name: 'Collections', href: '/collections', icon: DollarSign },
  { name: 'Earnings Report', href: '/earnings', icon: TrendingUp },
  { name: 'Daily Sales', href: '/daily-sales', icon: Calendar },
  { name: 'Suppliers', href: '/suppliers', icon: Building2 },
];

export function Layout({ children, onLogout }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-card border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-lg p-2">
              <Pill className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1>Pharmacy MS</h1>
              <p className="text-sm text-muted-foreground">Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-border">
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full justify-start gap-3"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}