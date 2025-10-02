# Pharmacy Management System - Backend API Documentation

## Base URL
```
https://api.pharmacy-system.com/api/v1
```

## Authentication
All endpoints except `/auth/login` require JWT authentication token in header:
```
Authorization: Bearer <token>
```

## Response Format
All list endpoints return data in a consistent format:
```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "filters": {},
  "statistics": {}
}
```

---

## 1. Authentication & User Management

### Login
```http
POST /auth/login
```
**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```
**Response:**
```json
{
  "data": {
    "token": "jwt_token",
    "refreshToken": "refresh_token",
    "user": {
      "id": "string",
      "username": "string",
      "role": "admin|pharmacist|cashier",
      "name": "string",
      "permissions": ["inventory.read", "inventory.write", "sales.create"]
    }
  }
}
```

### Refresh Token
```http
POST /auth/refresh
```
**Request Body:**
```json
{
  "refreshToken": "string"
}
```

### Logout
```http
POST /auth/logout
```

### Get Users List
```http
GET /users
```
**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `role`: Filter by role (admin|pharmacist|cashier)
- `status`: active|inactive|all
- `search`: Search by name or username

**Response:**
```json
{
  "data": [
    {
      "id": "string",
      "username": "string",
      "name": "string",
      "role": "string",
      "status": "active|inactive",
      "lastLogin": "string",
      "createdAt": "string"
    }
  ],
  "pagination": {}
}
```

---

## 2. Inventory Management

### Medicine Schema
```json
{
  "id": "string",
  "tradeName": "string",
  "scientificName": "string",
  "barcode": "string",
  "packPrice": "number",
  "stripPrice": "number",
  "expiryDate": "string (ISO YYYY-MM-DD)",
  "stockQty": "number",
  "stripsPerPack": "number",
  "costPrice": "number",
  "bonusItems": "number",
  "stockStatus": "in_stock|low_stock|out_of_stock",
  "minStockLevel": "number",
  "maxStockLevel": "number",
  "reorderPoint": "number",
  "suppliers": [
    {
      "id": "string",
      "name": "string",
      "isPrimary": "boolean"
    }
  ],
  "category": "string",
  "manufacturer": "string",
  "batchNumber": "string",
  "location": "string"
}
```

### List All Medicines
```http
GET /inventory
```
**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `search`: Search by trade name, scientific name, or barcode
- `barcode`: Filter by exact barcode match
- `stockStatus`: in_stock|low_stock|out_of_stock|all
- `category`: Filter by category
- `supplierId`: Filter by supplier
- `expiryStatus`: expired|expiring_soon|normal|all
- `sortBy`: tradeName|scientificName|expiryDate|stockQty|packPrice (default: tradeName)
- `sortOrder`: asc|desc (default: asc)

**Response:**
```json
{
  "data": [/* array of medicine objects */],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "filters": {
    "applied": ["stockStatus", "category"],
    "counts": {
      "total": 100,
      "inStock": 75,
      "lowStock": 15,
      "outOfStock": 10,
      "expiringSoon": 8,
      "expired": 2
    }
  },
  "statistics": {
    "totalValue": 50000,
    "uniqueProducts": 100,
    "categories": 12
  }
}
```

### Get Single Medicine
```http
GET /inventory/:id
```
**Response:**
```json
{
  "data": {/* medicine object with full details */},
  "batches": [
    {
      "id": "string",
      "batchNumber": "string",
      "expiryDate": "string",
      "quantity": "number",
      "purchaseDate": "string"
    }
  ],
  "salesHistory": {
    "last30Days": 45,
    "last7Days": 12,
    "yesterday": 2,
    "averageDaily": 1.5,
    "trend": "increasing|decreasing|stable"
  },
  "stockMovements": [/* recent stock movements */]
}
```

### Add New Medicine
```http
POST /inventory
```
**Request Body:**
```json
{
  "tradeName": "string",
  "scientificName": "string",
  "barcode": "string",
  "packPrice": "number",
  "stripPrice": "number",
  "expiryDate": "string",
  "stockQty": "number",
  "stripsPerPack": "number",
  "costPrice": "number",
  "bonusItems": "number",
  "supplierIds": ["string"],
  "primarySupplierId": "string",
  "category": "string",
  "minStockLevel": "number",
  "reorderPoint": "number"
}
```

### Update Medicine
```http
PUT /inventory/:id
```

### Delete Medicine
```http
DELETE /inventory/:id
```

### Search by Barcode (Quick Scan)
```http
GET /inventory/barcode/:barcode
```
**Response:** Returns single medicine object or 404

### Manage Medicine Suppliers
```http
GET /inventory/:id/suppliers
```
**Response:** Returns list of suppliers for this medicine

```http
POST /inventory/:id/suppliers
```
**Request Body:**
```json
{
  "supplierId": "string",
  "isPrimary": "boolean",
  "costPrice": "number",
  "leadTimeDays": "number"
}
```

```http
DELETE /inventory/:id/suppliers/:supplierId
```
Removes supplier association from medicine

---

## 3. Expiry Management

### Get Expiring/Expired Medicines
```http
GET /inventory/expiry
```
**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `status`: expired|expiring_soon|all (default: all)
- `days`: Days to look ahead for expiring (default: 30)
- `sortBy`: expiryDate|tradeName|stockValue (default: expiryDate)
- `sortOrder`: asc|desc (default: asc)

**Response:**
```json
{
  "data": [
    {
      "id": "string",
      "tradeName": "string",
      "scientificName": "string",
      "barcode": "string",
      "expiryDate": "string",
      "stockQty": "number",
      "packPrice": "number",
      "totalValue": "number",
      "expiryStatus": "expired|expiring_soon",
      "daysUntilExpiry": "number",
      "batchNumber": "string",
      "suppliers": [
        {
          "id": "string",
          "name": "string",
          "isPrimary": "boolean"
        }
      ]
    }
  ],
  "pagination": {},
  "statistics": {
    "totalExpired": "number",
    "totalExpiringSoon": "number",
    "estimatedLoss": "number",
    "itemsExpiring7Days": "number",
    "itemsExpiring30Days": "number"
  }
}
```

---

## 4. Point of Sale (POS)

### Sales Transaction Schema
```json
{
  "id": "string",
  "invoiceNumber": "string",
  "date": "string",
  "items": [
    {
      "medicineId": "string",
      "medicineName": "string",
      "quantity": "number",
      "unit": "pack|strip",
      "unitPrice": "number",
      "discount": "number",
      "total": "number"
    }
  ],
  "subtotal": "number",
  "discount": "number",
  "tax": "number",
  "totalAmount": "number",
  "paymentMethod": "cash|card|mobile|credit",
  "receivedAmount": "number",
  "changeAmount": "number",
  "customerId": "string",
  "cashierId": "string",
  "status": "completed|pending|cancelled",
  "notes": "string"
}
```

### Create Sale
```http
POST /sales
```
**Request Body:**
```json
{
  "items": [
    {
      "medicineId": "string",
      "quantity": "number",
      "unit": "pack|strip",
      "discount": "number"
    }
  ],
  "paymentMethod": "cash|card|mobile|credit",
  "receivedAmount": "number",
  "customerId": "string",
  "discountType": "percentage|fixed",
  "discountValue": "number"
}
```
**Response:** Returns complete transaction object

### Get Sales List
```http
GET /sales
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `date`: Specific date (YYYY-MM-DD)
- `startDate`: Start date for range
- `endDate`: End date for range
- `cashierId`: Filter by cashier
- `paymentMethod`: Filter by payment method
- `status`: completed|pending|cancelled|all

**Response:**
```json
{
  "data": [/* array of transaction objects */],
  "pagination": {},
  "statistics": {
    "totalSales": "number",
    "totalRevenue": "number",
    "averageTransaction": "number",
    "paymentBreakdown": {
      "cash": "number",
      "card": "number",
      "mobile": "number",
      "credit": "number"
    }
  }
}
```

### Get Sale by ID
```http
GET /sales/:id
```

### Void Sale
```http
POST /sales/:id/void
```
**Request Body:**
```json
{
  "reason": "string",
  "authorizedBy": "string"
}
```

---

## 5. POS Returns

### Process Return
```http
POST /returns
```
**Request Body:**
```json
{
  "originalSaleId": "string",
  "items": [
    {
      "medicineId": "string",
      "quantity": "number",
      "unit": "pack|strip",
      "reason": "expired|damaged|wrong_item|customer_request|other",
      "notes": "string"
    }
  ],
  "refundMethod": "cash|card|credit|exchange"
}
```

### Get Returns List
```http
GET /returns
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `date`: Specific date
- `startDate`: Start date
- `endDate`: End date
- `reason`: Filter by return reason

**Response:**
```json
{
  "data": [
    {
      "id": "string",
      "returnNumber": "string",
      "originalSaleId": "string",
      "date": "string",
      "items": [],
      "totalRefund": "number",
      "refundMethod": "string",
      "processedBy": "string",
      "status": "pending|approved|completed"
    }
  ],
  "pagination": {},
  "statistics": {
    "totalReturns": "number",
    "totalRefunded": "number",
    "topReturnReasons": []
  }
}
```

---

## 6. Invoices Management

### Invoice Schema
```json
{
  "id": "string",
  "invoiceNumber": "string",
  "type": "sale|purchase|return",
  "date": "string",
  "dueDate": "string",
  "customerId": "string",
  "customerName": "string",
  "customerPhone": "string",
  "items": [
    {
      "medicineId": "string",
      "description": "string",
      "quantity": "number",
      "unitPrice": "number",
      "discount": "number",
      "tax": "number",
      "total": "number"
    }
  ],
  "subtotal": "number",
  "discount": "number",
  "tax": "number",
  "totalAmount": "number",
  "paidAmount": "number",
  "balanceDue": "number",
  "status": "draft|sent|paid|partial|overdue|cancelled",
  "paymentTerms": "string",
  "notes": "string"
}
```

### List Invoices
```http
GET /invoices
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `type`: sale|purchase|return|all
- `status`: draft|sent|paid|partial|overdue|cancelled|all
- `customerId`: Filter by customer
- `startDate`: Start date
- `endDate`: End date
- `search`: Search invoice number or customer name
- `sortBy`: date|dueDate|totalAmount|status
- `sortOrder`: asc|desc

**Response:**
```json
{
  "data": [/* array of invoice objects */],
  "pagination": {},
  "statistics": {
    "totalInvoices": "number",
    "totalAmount": "number",
    "paidAmount": "number",
    "pendingAmount": "number",
    "overdueAmount": "number",
    "overdueCount": "number"
  }
}
```

### Get Invoice Details
```http
GET /invoices/:id
```
**Response:**
```json
{
  "data": {/* complete invoice object */},
  "payments": [
    {
      "id": "string",
      "date": "string",
      "amount": "number",
      "method": "string",
      "reference": "string"
    }
  ],
  "history": [/* audit log of changes */]
}
```

### Create Invoice
```http
POST /invoices
```

### Update Invoice
```http
PUT /invoices/:id
```

### Delete Invoice
```http
DELETE /invoices/:id
```

### Send Invoice Email
```http
POST /invoices/:id/send
```
**Request Body:**
```json
{
  "email": "string",
  "cc": ["string"],
  "subject": "string",
  "message": "string"
}
```

### Generate PDF
```http
GET /invoices/:id/pdf
```
Returns PDF file

---

## 7. Suppliers Management

### Supplier Schema
```json
{
  "id": "string",
  "name": "string",
  "code": "string",
  "contactPerson": "string",
  "phone": "string",
  "email": "string",
  "address": "string",
  "city": "string",
  "country": "string",
  "taxId": "string",
  "status": "active|inactive|blocked",
  "paymentTerms": "string",
  "creditLimit": "number",
  "currentBalance": "number",
  "rating": "number",
  "notes": "string",
  "createdAt": "string",
  "lastOrderDate": "string"
}
```

### List Suppliers
```http
GET /suppliers
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `status`: active|inactive|blocked|all
- `search`: Search by name, code, or contact
- `hasBalance`: true|false
- `sortBy`: name|balance|lastOrderDate|rating
- `sortOrder`: asc|desc

**Response:**
```json
{
  "data": [/* array of supplier objects */],
  "pagination": {},
  "statistics": {
    "totalSuppliers": "number",
    "activeSuppliers": "number",
    "totalOutstanding": "number",
    "averageRating": "number"
  }
}
```

### Get Supplier Details
```http
GET /suppliers/:id
```
**Response:**
```json
{
  "data": {/* supplier object */},
  "recentOrders": [/* last 10 orders */],
  "topProducts": [/* top supplied products */],
  "paymentHistory": [/* recent payments */],
  "statistics": {
    "totalOrders": "number",
    "totalPurchased": "number",
    "averageOrderValue": "number",
    "onTimeDeliveryRate": "number"
  }
}
```

### Create Supplier
```http
POST /suppliers
```

### Update Supplier
```http
PUT /suppliers/:id
```

### Delete Supplier
```http
DELETE /suppliers/:id
```

### Get Supplier Invoices
```http
GET /suppliers/:id/invoices
```
**Query Parameters:** Same as invoice list endpoint

### Get Supplier Products
```http
GET /suppliers/:id/products
```
Returns medicines supplied by this supplier

---

## 8. Collections & Payments

### Payment Schema
```json
{
  "id": "string",
  "paymentNumber": "string",
  "invoiceId": "string",
  "customerId": "string",
  "amount": "number",
  "paymentDate": "string",
  "paymentMethod": "cash|card|bank_transfer|cheque|mobile",
  "reference": "string",
  "bankName": "string",
  "chequeNumber": "string",
  "status": "pending|completed|failed|cancelled",
  "notes": "string",
  "processedBy": "string",
  "receiptUrl": "string"
}
```

### List Collections
```http
GET /collections
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `status`: pending|completed|failed|cancelled|all
- `paymentMethod`: Filter by payment method
- `startDate`: Start date
- `endDate`: End date
- `customerId`: Filter by customer
- `minAmount`: Minimum amount
- `maxAmount`: Maximum amount

**Response:**
```json
{
  "data": [/* array of payment objects */],
  "pagination": {},
  "statistics": {
    "totalCollected": "number",
    "pendingAmount": "number",
    "todayCollections": "number",
    "weekCollections": "number",
    "monthCollections": "number",
    "paymentMethodBreakdown": {}
  }
}
```

### Record Payment
```http
POST /collections
```
**Request Body:**
```json
{
  "invoiceId": "string",
  "amount": "number",
  "paymentMethod": "string",
  "reference": "string",
  "bankName": "string",
  "chequeNumber": "string",
  "notes": "string"
}
```

### Get Pending Payments
```http
GET /collections/pending
```
**Response:** Returns invoices with outstanding balances

### Get Overdue Payments
```http
GET /collections/overdue
```
**Query Parameters:**
- `daysOverdue`: Minimum days overdue (default: 1)

---

## 9. Dashboard & Reports

### Dashboard Statistics
```http
GET /dashboard/stats
```
**Query Parameters:**
- `period`: today|week|month|year|custom
- `startDate`: For custom period
- `endDate`: For custom period

**Response:**
```json
{
  "data": {
    "sales": {
      "total": "number",
      "count": "number",
      "average": "number",
      "growth": "number"
    },
    "inventory": {
      "totalValue": "number",
      "lowStockItems": "number",
      "expiringItems": "number",
      "outOfStock": "number"
    },
    "financial": {
      "revenue": "number",
      "profit": "number",
      "pendingPayments": "number",
      "overduePayments": "number"
    },
    "topProducts": [
      {
        "id": "string",
        "name": "string",
        "unitsSold": "number",
        "revenue": "number"
      }
    ],
    "recentTransactions": [/* last 10 transactions */],
    "salesChart": {
      "labels": ["Mon", "Tue", "Wed"],
      "datasets": [
        {
          "label": "Sales",
          "data": [100, 150, 120]
        }
      ]
    },
    "categoryBreakdown": [
      {
        "category": "string",
        "count": "number",
        "percentage": "number"
      }
    ]
  }
}
```

### Daily Sales Report
```http
GET /reports/daily-sales
```
**Query Parameters:**
- `date`: Specific date (default: today)
- `groupBy`: hour|cashier|paymentMethod|category

**Response:**
```json
{
  "data": [
    {
      "period": "string",
      "transactions": "number",
      "revenue": "number",
      "profit": "number",
      "items": [/* detailed item sales */]
    }
  ],
  "statistics": {
    "openingTime": "string",
    "closingTime": "string",
    "totalTransactions": "number",
    "totalRevenue": "number",
    "totalProfit": "number",
    "averageTransaction": "number",
    "topSellingItem": {},
    "busiestHour": "string"
  }
}
```

### Earnings Report
```http
GET /reports/earnings
```
**Query Parameters:**
- `period`: daily|weekly|monthly|yearly|custom
- `startDate`: Start date
- `endDate`: End date
- `groupBy`: date|category|supplier|product

**Response:**
```json
{
  "data": [
    {
      "period": "string",
      "revenue": "number",
      "cost": "number",
      "profit": "number",
      "margin": "number",
      "transactions": "number"
    }
  ],
  "statistics": {
    "totalRevenue": "number",
    "totalCost": "number",
    "grossProfit": "number",
    "netProfit": "number",
    "profitMargin": "number",
    "averageTransactionValue": "number",
    "growthRate": "number"
  },
  "breakdown": {
    "byCategory": [],
    "byPaymentMethod": [],
    "byProduct": []
  }
}
```

### Inventory Report
```http
GET /reports/inventory
```
**Query Parameters:**
- `type`: stock_value|movement|expiry|low_stock
- `category`: Filter by category
- `supplierId`: Filter by supplier

**Response:**
```json
{
  "data": [/* inventory items with relevant metrics */],
  "statistics": {
    "totalItems": "number",
    "totalValue": "number",
    "averageValue": "number",
    "turnoverRate": "number",
    "deadStock": "number"
  }
}
```

---

## 10. Stock Management

### Stock Movement Schema
```json
{
  "id": "string",
  "medicineId": "string",
  "type": "purchase|sale|return|adjustment|transfer|expired",
  "quantity": "number",
  "previousQty": "number",
  "newQty": "number",
  "reference": "string",
  "reason": "string",
  "notes": "string",
  "performedBy": "string",
  "date": "string"
}
```

### Get Stock Movements
```http
GET /stock/movements
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `medicineId`: Filter by medicine
- `type`: Filter by movement type
- `startDate`: Start date
- `endDate`: End date

**Response:**
```json
{
  "data": [/* array of movement objects */],
  "pagination": {},
  "statistics": {
    "totalMovements": "number",
    "totalIn": "number",
    "totalOut": "number",
    "adjustments": "number"
  }
}
```

### Stock Adjustment
```http
POST /stock/adjustments
```
**Request Body:**
```json
{
  "medicineId": "string",
  "adjustmentType": "add|remove|correction",
  "quantity": "number",
  "reason": "damaged|expired|counting_error|theft|other",
  "notes": "string"
}
```

### Stock Transfer
```http
POST /stock/transfers
```
**Request Body:**
```json
{
  "fromLocation": "string",
  "toLocation": "string",
  "items": [
    {
      "medicineId": "string",
      "quantity": "number"
    }
  ],
  "reason": "string",
  "notes": "string"
}
```

### Stock Count
```http
POST /stock/count
```
**Request Body:**
```json
{
  "items": [
    {
      "medicineId": "string",
      "countedQty": "number",
      "systemQty": "number",
      "variance": "number"
    }
  ],
  "notes": "string"
}
```

### Get Low Stock Items
```http
GET /stock/low
```
**Response:**
```json
{
  "data": [
    {
      "id": "string",
      "tradeName": "string",
      "currentStock": "number",
      "minStockLevel": "number",
      "reorderPoint": "number",
      "daysUntilStockout": "number",
      "suggestedOrderQty": "number",
      "suppliers": [{}]
    }
  ],
  "pagination": {},
  "statistics": {
    "criticalItems": "number",
    "lowStockItems": "number",
    "estimatedOrderValue": "number"
  }
}
```

### Stock Alert Settings
```http
GET /stock/settings
PUT /stock/settings
```
**Request Body for PUT:**
```json
{
  "lowStockThreshold": "number",
  "criticalStockThreshold": "number",
  "expiryAlertDays": "number",
  "enableEmailAlerts": "boolean",
  "alertEmails": ["string"],
  "enableSmsAlerts": "boolean",
  "alertPhones": ["string"]
}
```

---

## 11. Batch & Lot Management

### Batch Schema
```json
{
  "id": "string",
  "batchNumber": "string",
  "medicineId": "string",
  "expiryDate": "string",
  "manufacturingDate": "string",
  "quantity": "number",
  "remainingQty": "number",
  "supplierId": "string",
  "purchaseOrderId": "string",
  "purchaseDate": "string",
  "costPrice": "number",
  "status": "active|expired|recalled|finished"
}
```

### List Batches
```http
GET /batches
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `medicineId`: Filter by medicine
- `supplierId`: Filter by supplier
- `status`: active|expired|recalled|finished|all
- `expiryStatus`: expired|expiring_soon|normal

**Response:**
```json
{
  "data": [/* array of batch objects */],
  "pagination": {},
  "statistics": {
    "totalBatches": "number",
    "activeBatches": "number",
    "expiredBatches": "number",
    "totalValue": "number"
  }
}
```

### Get Batch Details
```http
GET /batches/:id
```

### Create Batch
```http
POST /batches
```

### Update Batch
```http
PUT /batches/:id
```

### Recall Batch
```http
POST /batches/:id/recall
```
**Request Body:**
```json
{
  "reason": "string",
  "notes": "string"
}
```

---

## 12. Customers Management

### Customer Schema
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "address": "string",
  "dateOfBirth": "string",
  "loyaltyNumber": "string",
  "loyaltyPoints": "number",
  "creditLimit": "number",
  "currentBalance": "number",
  "notes": "string",
  "createdAt": "string",
  "lastPurchase": "string"
}
```

### List Customers
```http
GET /customers
```
**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `search`: Search by name, phone, or loyalty number
- `hasBalance`: true|false
- `sortBy`: name|lastPurchase|balance|loyaltyPoints

**Response:**
```json
{
  "data": [/* array of customer objects */],
  "pagination": {},
  "statistics": {
    "totalCustomers": "number",
    "activeCustomers": "number",
    "totalOutstanding": "number",
    "totalLoyaltyPoints": "number"
  }
}
```

### Get Customer Details
```http
GET /customers/:id
```
**Response:**
```json
{
  "data": {/* customer object */},
  "purchaseHistory": [/* recent purchases */],
  "favorites": [/* frequently purchased items */],
  "creditHistory": [/* credit transactions */]
}
```

---

## Error Response Format
All endpoints return errors in this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "field": "field_name (for validation errors)",
    "details": {}
  }
}
```

## Common Error Codes
- `AUTH_FAILED`: Authentication failed
- `AUTH_EXPIRED`: Token expired
- `PERMISSION_DENIED`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Input validation failed
- `DUPLICATE_ENTRY`: Duplicate barcode or unique field
- `INSUFFICIENT_STOCK`: Not enough stock available
- `BUSINESS_RULE_VIOLATION`: Business logic constraint violated
- `SERVER_ERROR`: Internal server error

## WebSocket Events (Real-time Updates)
```javascript
// Connection
ws://api.pharmacy-system.com/ws

// Subscribe to events
{
  "action": "subscribe",
  "events": ["stock_update", "new_sale"]
}

// Events
- stock_update: When stock levels change
- new_sale: When a new sale is made
- low_stock_alert: When item reaches low stock threshold
- expiry_alert: Daily expiry notifications
- price_update: When prices are updated
- new_return: When a return is processed
```

## Rate Limiting
- 100 requests per minute per user
- 1000 requests per hour per user
- Batch operations limited to 100 items per request

## Audit Log
All critical operations are logged:
```http
GET /audit-log
```
**Query Parameters:**
- `userId`: Filter by user
- `action`: Filter by action type
- `entity`: Filter by entity type (medicine, invoice, etc.)
- `startDate`: Start date
- `endDate`: End date

## Export Endpoints
All list endpoints support export:
```http
GET /inventory?export=csv
GET /inventory?export=pdf
GET /inventory?export=excel
```

## Implementation Notes for Backend Developer

### Database Design Considerations
1. **Indexes**: Add composite indexes on (barcode, tradeName), (expiryDate, stockQty)
2. **Partitioning**: Consider partitioning large tables (sales, stock_movements) by date
3. **Archival**: Implement data archival for transactions older than 2 years
4. **Soft Deletes**: Implement for all critical entities (invoices, sales, medicines)

### Performance Optimizations
1. **Caching Strategy**:
   - Cache dashboard statistics (5 minute TTL)
   - Cache inventory counts (1 minute TTL)
   - Cache supplier and customer lists (10 minute TTL)

2. **Query Optimization**:
   - Use database views for complex reports
   - Implement query result pagination at database level
   - Use connection pooling

3. **Background Jobs**:
   - Daily expiry check at 6 AM
   - Low stock alerts every 4 hours
   - Report generation in background
   - Email notifications queue

### Security Requirements
1. **Authentication & Authorization**:
   - Implement JWT with refresh tokens (15 min access, 7 day refresh)
   - Role-based permissions matrix
   - API key for third-party integrations
   - Rate limiting per user and endpoint

2. **Data Protection**:
   - Encrypt sensitive data at rest
   - Implement field-level encryption for financial data
   - Audit log for all data modifications
   - GDPR compliance for customer data

3. **Input Validation**:
   - Sanitize all inputs
   - Implement request signing for critical operations
   - CORS configuration with whitelist
   - SQL injection prevention

### Business Rules Engine
1. **Stock Management**:
   - Automatic reorder point calculation
   - FIFO/LIFO batch selection
   - Minimum order quantity enforcement
   - Stock reservation for pending orders

2. **Pricing Rules**:
   - Bulk discount calculations
   - Customer-specific pricing
   - Promotional pricing with date ranges
   - Margin protection rules

3. **Compliance**:
   - Prescription drug handling
   - Controlled substance tracking
   - Temperature-sensitive item monitoring
   - Regulatory reporting

### Integration Points
1. **Payment Gateways**: Stripe, PayPal, local providers
2. **SMS Gateway**: For alerts and notifications
3. **Email Service**: SendGrid or AWS SES
4. **Accounting Software**: QuickBooks, Xero export
5. **Barcode Scanner**: WebSocket support for hardware scanners
6. **Label Printer**: ZPL/EPL command generation

### Monitoring & Logging
1. **Application Monitoring**:
   - APM integration (New Relic, DataDog)
   - Error tracking (Sentry)
   - Performance metrics
   - Custom business metrics

2. **Infrastructure**:
   - Health check endpoints
   - Database connection monitoring
   - Queue depth monitoring
   - Disk space alerts

### Deployment Requirements
1. **Environment Variables**:
   ```
   DATABASE_URL
   REDIS_URL
   JWT_SECRET
   REFRESH_TOKEN_SECRET
   SMTP_CONFIG
   SMS_API_KEY
   PAYMENT_GATEWAY_KEYS
   ```

2. **Docker Support**:
   - Multi-stage build
   - Health checks
   - Graceful shutdown
   - Volume mounts for uploads

3. **Backup Strategy**:
   - Daily database backups
   - Point-in-time recovery
   - Backup verification
   - Disaster recovery plan