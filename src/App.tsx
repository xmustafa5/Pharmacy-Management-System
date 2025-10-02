import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { InventoryPage } from './components/InventoryPage';
import { ExpiryAlertsPage } from './components/ExpiryAlertsPage';
import { InvoiceListPage } from './components/InvoiceListPage';
import { InvoiceDetailsPage } from './components/InvoiceDetailsPage';
import { POSSalesPage } from './components/POSSalesPage';
import { POSReturnPage } from './components/POSReturnPage';
import { CollectionsPage } from './components/CollectionsPage';
import { EarningsReportPage } from './components/EarningsReportPage';
import { DailySalesPage } from './components/DailySalesPage';
import { SupplierManagementPage } from './components/SupplierManagementPage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  // if (!isAuthenticated) {
  //   return <LoginPage onLogin={handleLogin} />;
  // }

  return (
    <Router>
      <Layout onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/expiry-alerts" element={<ExpiryAlertsPage />} />
          <Route path="/invoices" element={<InvoiceListPage />} />
          <Route path="/invoices/:id" element={<InvoiceDetailsPage />} />
          <Route path="/pos" element={<POSSalesPage />} />
          <Route path="/pos-return" element={<POSReturnPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/earnings" element={<EarningsReportPage />} />
          <Route path="/daily-sales" element={<DailySalesPage />} />
          <Route path="/suppliers" element={<SupplierManagementPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}