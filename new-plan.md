# Pharmacy Management System - Page Specifications

**Version:** 1.0  
**Date:** October 13, 2025

---

# PAGES

1. **Dashboard**
2. **Inventory Management**
   - a. Medicines List
   - b. Medicine Details
   - c. Expiring Medicines
   - d. Stock History
3. **Suppliers**
4. **Supplier Invoices (Billing Appointments)**
5. **Collections**
6. **Point of Sale (POS)**
7. **Sales History**
8. **Returns Management**
9. **Reports**
   - a. Earnings Report
   - b. Daily Sales Report
10. **User Management**
11. **Settings**

---

## 1. DASHBOARD

### Features:

#### Notifications Section:
- **Warnings (Yellow):**
  - Payment due in 1-2 days
  - Low stock items approaching minimum level
- **Critical Alerts (Red):**
  - Expired medicines
  - Out of stock items
  - Overdue payments
- **Normal Notifications (Green):**
  - Recent sales completed
  - Stock replenished
  - Payments received

#### Header Statistics Cards:
| Statistic | Description | Color |
|-----------|-------------|-------|
| Today's Sales | Total revenue for current day | Green |
| Total Products | Count of all medicines in inventory | Blue |
| Low Stock Items | Medicines below reorder point | Orange |
| Expiring Soon | Medicines expiring in 30 days | Yellow |
| Pending Payments | Total amount due to suppliers | Red |
| Out of Stock | Medicines with zero quantity | Red |

#### Sales Chart:
- **Type:** Stacked Area Chart
- **Data:** Last 7 days sales trend
- **X-Axis:** Days (Mon, Tue, Wed, etc.)
- **Y-Axis:** Sales Amount
- **Shows:** Daily revenue and profit comparison

#### Recent Sales Table:
| Column | Description | Width |
|--------|-------------|-------|
| Sale # | Transaction number | 100px |
| Date/Time | Transaction timestamp | 150px |
| Items Count | Number of items sold | 80px |
| Total Amount | Sale total | 100px |
| Payment Method | Cash/Card/Credit | 100px |
| Cashier | Employee name | 120px |
| Actions | View details button | 80px |

**[View More]** - Link to Sales History page

---

## 2. INVENTORY MANAGEMENT

### a. Medicines List Page

#### Header Section:
- **Search Field:**
  - Search by: Trade Name, Scientific Name, Barcode
  - Placeholder: "Search medicine..."
  - Icon: Search icon with barcode scanner button
  
- **Filter Dropdowns:**
  1. **Stock Status:**
     - All
     - In Stock
     - Low Stock
     - Out of Stock
  
  2. **Medicine Type:**
     - All Types
     - Tablet
     - Syrup
     - Cream
     - Spray
     - Injection
     - Drops
  
  3. **Expiry Status:**
     - All
     - Normal
     - Expiring Soon (30 days)
     - Expired
  
  4. **Supplier:**
     - All Suppliers
     - [Dynamic list of suppliers]

- **Action Buttons:**
  - **Add New Medicine** (Primary Button)
  - **Import CSV** (Secondary Button)
  - **Export to Excel** (Secondary Button)
  - **Scan Barcode** (Icon Button)

#### Medicines Table:

| Column | Type | Width | Sortable | Notes |
|--------|------|-------|----------|-------|
| Barcode | Text | 120px | Yes | Unique identifier |
| Trade Name | Text | 200px | Yes | Bold font |
| Scientific Name | Text | 200px | Yes | Gray color |
| Medicine Type | Badge | 100px | Yes | Color-coded badge |
| Size/Dose | Text | 100px | No | e.g., 500mg, 100ml |
| Pack Price | Currency | 100px | Yes | Right aligned |
| Strip Price | Currency | 100px | Yes | Right aligned |
| Strips/Pack | Number | 80px | No | Center aligned |
| Current Stock | Number | 100px | Yes | Color based on status |
| Stock Status | Badge | 100px | Yes | Green/Orange/Red |
| Expiry Date | Date | 120px | Yes | Highlight if soon/expired |
| Actions | Icons | 100px | No | View, Edit, Delete |

**Stock Status Colors:**
- **Green (In Stock):** Stock > reorder point
- **Orange (Low Stock):** Stock ≤ reorder point
- **Red (Out of Stock):** Stock = 0

**Table Features:**
- Pagination: 20 items per page
- Row click: Navigate to Medicine Details
- Bulk actions: Delete selected, Export selected

#### Add/Edit Medicine Dialog:

**Dialog Title:** Add New Medicine / Edit Medicine

**Form Fields:**

| Field Name | Type | Required | Validation | Notes |
|------------|------|----------|------------|-------|
| Trade Name | Text Input | Yes | Min 2 chars | Unique |
| Scientific Name | Text Input | Yes | Min 2 chars | - |
| Barcode | Text Input | Yes | Unique | Auto-generate option |
| Medicine Type | Dropdown | Yes | - | Tablet, Syrup, etc. |
| Size/Dose | Text Input | Yes | - | e.g., 500mg, 100ml |
| Strips Per Pack | Number | Yes | Min 1 | Default: 1 |
| Pack Price | Number | Yes | Min 0.01 | Two decimals |
| Strip Price | Number | Auto-calc | - | pack_price / strips_per_pack |
| Category | Dropdown | No | - | Optional grouping |
| Manufacturer | Text Input | No | - | Optional |
| Description | Textarea | No | Max 500 chars | Optional |
| Storage Location | Text Input | No | - | e.g., Shelf A-5 |
| Requires Prescription | Checkbox | No | - | Default: false |
| Min Stock Level | Number | Yes | Min 0 | Alert threshold |
| Reorder Point | Number | Yes | Min 0 | Reorder threshold |

**Buttons:**
- **Save** (Primary)
- **Save & Add Batch** (Secondary)
- **Cancel** (Secondary)

---

### b. Medicine Details Page

#### Header Section:
- **Breadcrumb:** Home > Inventory > [Medicine Trade Name]
- **Action Buttons:**
  - Edit Medicine
  - Add New Batch
  - Delete Medicine
  - Print Label

#### Overview Details Card:

**Medicine Information:**
| Field | Value |
|-------|-------|
| Trade Name | [Value] |
| Scientific Name | [Value] |
| Barcode | [Value] with barcode image |
| Medicine Type | [Badge] |
| Size/Dose | [Value] |
| Pack Price | [Currency] |
| Strip Price | [Currency] |
| Strips Per Pack | [Number] |
| Current Stock | [Number with color] |
| Stock Status | [Badge] |
| Category | [Value] |
| Manufacturer | [Value] |
| Storage Location | [Value] |

#### Batches Section:

**Header:**
- Section Title: "Medicine Batches"
- Button: Add New Batch

**Batches Table:**

| Column | Type | Width | Notes |
|--------|------|-------|-------|
| Batch Number | Text | 120px | Unique identifier |
| Supplier | Text | 150px | Link to supplier |
| Invoice # | Link | 100px | Link to invoice |
| Quantity Received | Number | 100px | Original amount |
| Bonus Items | Number | 80px | Free items |
| Current Quantity | Number | 100px | Remaining |
| Discount % | Percentage | 80px | Discount applied |
| Original Cost Price | Currency | 120px | Before discount |
| Effective Cost Price | Currency | 120px | After discount/bonus |
| Expiry Date | Date | 120px | Highlight if soon |
| Status | Badge | 100px | Active/Expired |
| Actions | Icons | 80px | Edit, Delete |

**Batch Cost Calculation Formula:**
```
Effective Cost Price = (Original Cost Price × (1 - Discount%)) / 
                       (Quantity Received + Bonus Quantity)
```

#### Add/Edit Batch Dialog:

**Form Fields:**

| Field Name | Type | Required | Validation | Notes |
|------------|------|----------|------------|-------|
| Batch Number | Text Input | Yes | Unique | Auto-generate option |
| Supplier | Dropdown | Yes | - | From suppliers list |
| Invoice | Dropdown | No | - | Link to supplier invoice |
| Quantity Received | Number | Yes | Min 1 | Total packs received |
| Bonus Quantity | Number | No | Min 0 | Default: 0 |
| Original Cost Price | Number | Yes | Min 0.01 | Per pack |
| Discount Percentage | Number | No | 0-100 | Default: 0 |
| Effective Cost Price | Number | Read-only | - | Auto-calculated |
| Expiry Date | Date Picker | Yes | Future date | Required |
| Manufacturing Date | Date Picker | No | Past date | Optional |
| Arrival Date | Date Picker | Yes | - | Default: Today |

**Buttons:**
- Save Batch
- Cancel

#### Sales History Section:

**Statistics Cards:**
- Last 7 Days: [X] units sold
- Last 30 Days: [X] units sold
- Total Sold: [X] units
- Average Daily Sales: [X] units

**Chart:**
- Type: Line Chart
- Period: Last 30 days
- Data: Daily sales quantity

#### Stock Movement History Table:

| Column | Width | Description |
|--------|-------|-------------|
| Date/Time | 150px | Transaction timestamp |
| Movement Type | 120px | Purchase/Sale/Return/Adjustment |
| Quantity | 80px | Amount changed (+/-) |
| Before | 80px | Stock before transaction |
| After | 80px | Stock after transaction |
| Reference | 120px | Sale #, Invoice #, etc. |
| Performed By | 120px | User who made change |
| Notes | 200px | Additional details |

---

### c. Expiring Medicines Page

#### Header Section:
- **Page Title:** Expiring & Expired Medicines
- **Breadcrumb:** Home > Inventory > Expiring Medicines

- **Filter Dropdowns:**
  1. **Status:**
     - All
     - Expired (Already past expiry)
     - Expiring in 7 days
     - Expiring in 30 days
     - Expiring in 60 days
  
  2. **Sort By:**
     - Expiry Date (Nearest first)
     - Stock Value (Highest first)
     - Quantity (Highest first)

- **Action Buttons:**
  - Export Report
  - Mark for Return

#### Expiring Medicines Table:

| Column | Type | Width | Notes |
|--------|------|-------|-------|
| Medicine Name | Text | 200px | Trade name |
| Batch Number | Text | 120px | Batch identifier |
| Barcode | Text | 120px | Product barcode |
| Current Stock | Number | 100px | Remaining quantity |
| Pack Price | Currency | 100px | Selling price |
| Total Value | Currency | 120px | stock × pack_price |
| Expiry Date | Date | 120px | Color-coded |
| Days Until Expiry | Number | 100px | Color-coded |
| Supplier | Text | 150px | Source supplier |
| Status | Badge | 100px | Expired/Expiring Soon |
| Actions | Icons | 120px | Return to Supplier |

**Color Coding:**
- **Red:** Expired (past date)
- **Orange:** 0-7 days until expiry
- **Yellow:** 8-30 days until expiry

**Statistics Summary:**
- Total Expired Items: [X] items
- Total Estimated Loss: $[X]
- Expiring in 7 Days: [X] items
- Expiring in 30 Days: [X] items

---

### d. Stock History Page

#### Header Section:
- **Search Field:** Search by medicine name
- **Filter Dropdowns:**
  1. **Movement Type:**
     - All Types
     - Purchase (Stock In)
     - Sale (Stock Out)
     - Return (Customer Return)
     - Return to Supplier
     - Adjustment
     - Expired
     - Damaged
  
  2. **Date Range:**
     - Today
     - Last 7 Days
     - Last 30 Days
     - Custom Range (Date Picker)
  
  3. **User:**
     - All Users
     - [Dynamic user list]

- **Action Buttons:**
  - Export to Excel
  - Print Report

#### Stock Movement Table:

| Column | Type | Width | Notes |
|--------|------|-------|-------|
| Date/Time | DateTime | 150px | Full timestamp |
| Medicine Name | Text | 200px | Trade name |
| Barcode | Text | 100px | Product code |
| Movement Type | Badge | 120px | Color-coded |
| Quantity | Number | 80px | (+/-) indicator |
| Before Stock | Number | 80px | Stock level before |
| After Stock | Number | 80px | Stock level after |
| Reference | Link | 120px | Sale#/Invoice# |
| User | Text | 120px | Who performed action |
| Notes | Text | 200px | Additional details |
| Actions | Icons | 80px | View Details |

**Movement Type Colors:**
- **Green:** Purchase, Return (Stock increases)
- **Red:** Sale, Expired, Damaged (Stock decreases)
- **Blue:** Adjustment, Transfer

---

## 3. SUPPLIERS

#### Header Section:
- **Search Field:**
  - Search by: Name, Contact Person, Phone, Email
  - Placeholder: "Search supplier..."

- **Filter Dropdown:**
  - **Status:**
    - All
    - Active
    - Inactive
    - Blocked

- **Action Buttons:**
  - **Add New Supplier** (Primary Button)
  - **Import Suppliers** (Secondary Button)
  - **Export to Excel** (Secondary Button)

#### Suppliers Table:

| Column | Type | Width | Sortable | Notes |
|--------|------|-------|----------|-------|
| Supplier Code | Text | 100px | Yes | Unique ID |
| Company Name | Text | 200px | Yes | Bold font |
| Contact Person | Text | 150px | Yes | - |
| Phone | Text | 120px | No | - |
| Email | Text | 180px | No | - |
| Products Count | Number | 100px | Yes | # of supplied products |
| Current Balance | Currency | 120px | Yes | Amount owed |
| Status | Badge | 100px | Yes | Active/Inactive/Blocked |
| Rating | Stars | 100px | Yes | 1-5 stars |
| Actions | Icons | 120px | No | View, Edit, Delete |

**Table Features:**
- Pagination: 20 items per page
- Row click: Navigate to Supplier Details
- Highlight row if balance > 0 (Yellow background)

#### Add/Edit Supplier Dialog:

**Dialog Title:** Add New Supplier / Edit Supplier

**Form Fields:**

| Field Name | Type | Required | Validation | Notes |
|------------|------|----------|------------|-------|
| Company Name | Text Input | Yes | Min 2 chars | Unique |
| Supplier Code | Text Input | Yes | Unique | Auto-generate option |
| Contact Person | Text Input | Yes | Min 2 chars | - |
| Phone | Text Input | Yes | Valid phone | - |
| Email | Email Input | No | Valid email | Optional |
| Address | Textarea | No | Max 200 chars | Full address |
| City | Text Input | No | - | Optional |
| Country | Dropdown | No | - | Country list |
| Tax ID | Text Input | No | - | Tax registration # |
| Payment Terms | Text Input | No | - | e.g., "Net 30 days" |
| Credit Limit | Number | No | Min 0 | Max credit allowed |
| Status | Radio Buttons | Yes | - | Active/Inactive/Blocked |
| Rating | Star Rating | No | 1-5 | Default: 5 |
| Notes | Textarea | No | Max 500 chars | Additional info |

**Buttons:**
- Save
- Cancel

---

### Supplier Details Page

#### Header Section:
- **Breadcrumb:** Home > Suppliers > [Company Name]
- **Action Buttons:**
  - Edit Supplier
  - Add Invoice
  - Record Payment
  - Delete Supplier

#### Overview Details Card:

**Supplier Information:**
| Field | Value |
|-------|-------|
| Company Name | [Value] |
| Supplier Code | [Value] |
| Contact Person | [Value] |
| Phone | [Value] with call button |
| Email | [Value] with email button |
| Address | [Value] |
| City, Country | [Value] |
| Tax ID | [Value] |
| Payment Terms | [Value] |
| Credit Limit | [Currency] |
| Current Balance | [Currency] (Color: Red if > 0) |
| Status | [Badge] |
| Rating | [Stars] |
| Member Since | [Date] |
| Last Order Date | [Date] |

#### Statistics Cards:
- **Total Invoices:** [X] invoices
- **Total Purchased:** $[X]
- **Total Paid:** $[X]
- **Total Outstanding:** $[X]
- **Average Order Value:** $[X]

#### Supplied Products Table:

| Column | Width | Description |
|--------|-------|-------------|
| Medicine Name | 200px | Trade name |
| Category | 120px | Product category |
| Current Stock | 100px | In inventory |
| Last Purchase Date | 120px | Most recent order |
| Last Purchase Price | 120px | Cost per unit |
| Total Purchased (All Time) | 120px | Total quantity |
| Actions | 80px | View Product |

#### Recent Invoices Table:

| Column | Width | Description |
|--------|-------|-------------|
| Invoice # | 120px | Invoice number |
| Date | 120px | Invoice date |
| Total Amount | 120px | Invoice total |
| Amount Paid | 120px | Paid amount |
| Amount Due | 120px | Balance |
| Due Date | 120px | Payment due date |
| Status | 100px | Pending/Partial/Paid |
| Actions | 100px | View, Pay |

**[View All Invoices]** - Link to filtered invoices page

---

## 4. SUPPLIER INVOICES (Billing Appointments)

#### Header Section:
- **Search Field:** Search by invoice number, supplier name

- **Filter Dropdowns:**
  1. **Supplier:**
     - All Suppliers
     - [Dynamic supplier list]
  
  2. **Payment Status:**
     - All
     - Pending
     - Partial Paid
     - Fully Paid
     - Overdue
  
  3. **Date Range:**
     - This Month
     - Last Month
     - Last 3 Months
     - Custom Range

- **Action Buttons:**
  - **Add New Invoice** (Primary)
  - **Export to Excel**
  - **Print Report**

#### Supplier Invoices Table:

| Column | Type | Width | Sortable | Notes |
|--------|------|-------|----------|-------|
| Invoice # | Text | 120px | Yes | Unique number |
| Supplier | Text | 180px | Yes | Company name |
| Arrival Date | Date | 120px | Yes | When received |
| Total Amount | Currency | 120px | Yes | Full invoice amount |
| Amount Paid | Currency | 120px | Yes | Paid so far |
| Amount Due | Currency | 120px | Yes | Balance remaining |
| Due Date | Date | 120px | Yes | Payment deadline |
| Days Until Due | Number | 100px | Yes | Color-coded |
| Payment Status | Badge | 120px | Yes | Status indicator |
| Invoice File | Icon | 60px | No | PDF/Image icon |
| Actions | Icons | 140px | No | View, Pay, Return |

**Payment Status Colors:**
- **Green (Paid):** amount_due = 0
- **Yellow (Partial):** 0 < amount_due < total_amount
- **Orange (Pending):** amount_due = total_amount, not overdue
- **Red (Overdue):** amount_due > 0 and past due_date

**Days Until Due Colors:**
- **Red:** Overdue (negative days)
- **Orange:** 1-2 days remaining
- **Yellow:** 3-7 days remaining
- **Green:** 8+ days remaining

#### Add/Edit Invoice Dialog:

**Dialog Title:** Add New Invoice / Edit Invoice

**Form Fields:**

| Field Name | Type | Required | Validation | Notes |
|------------|------|----------|------------|-------|
| Invoice Number | Text Input | Yes | Unique | Manual entry |
| Supplier | Dropdown | Yes | - | From suppliers list |
| Arrival Date | Date Picker | Yes | - | Default: Today |
| Invoice File | File Upload | No | PDF/Image | Max 10MB |
| Payment Terms | Dropdown | No | - | Net 15/30/60 days |
| Due Date | Date Picker | No | After arrival | Auto-calculate option |
| Notes | Textarea | No | Max 500 chars | Optional |

**Products Section:**
- **Header:** Invoice Items
- **Button:** Add Product

**Products Table in Form:**

| Column | Type | Required | Notes |
|--------|------|----------|-------|
| Medicine | Autocomplete | Yes | Search medicines |
| Batch Number | Text Input | Yes | New batch |
| Quantity | Number | Yes | Min 1 |
| Bonus Quantity | Number | No | Free items |
| Unit Price | Number | Yes | Cost per pack |
| Discount % | Number | No | 0-100 |
| Subtotal | Number | Read-only | Auto-calculated |
| Actions | Icon | - | Remove row |

**Calculation Display:**
- Subtotal: $[X]
- Total Discount: $[X]
- **Total Amount: $[X]** (Bold)
- Amount to Pay Now: $[X] (Optional)
- Amount Due: $[X]

**Buttons:**
- Save Invoice
- Save & Add to Inventory
- Cancel

---

### Invoice Details Page

#### Header Section:
- **Breadcrumb:** Home > Invoices > [Invoice #]
- **Action Buttons:**
  - Edit Invoice
  - Record Payment
  - Process Return
  - Download PDF
  - Delete Invoice

#### Overview Details Card:

| Field | Value |
|-------|-------|
| Invoice Number | [Value] |
| Supplier | [Link to supplier] |
| Arrival Date | [Date] |
| Total Amount | [Currency] |
| Amount Paid | [Currency] |
| Amount Due | [Currency] (Bold, Red if > 0) |
| Due Date | [Date] |
| Days Until/Past Due | [Number with color] |
| Payment Status | [Badge] |
| Invoice File | [Download button] |
| Created By | [User] |
| Created At | [DateTime] |

#### Payment Timeline:
- Visual timeline showing:
  - Invoice Created
  - Payments Made (with dates and amounts)
  - Due Date
  - Current Status

#### Invoice Items Table:

| Column | Width | Description |
|--------|-------|-------------|
| Medicine Name | 200px | Trade name |
| Batch Number | 120px | Batch ID |
| Quantity | 80px | Packs received |
| Bonus | 60px | Free items |
| Unit Price | 100px | Cost per pack |
| Discount % | 80px | Discount applied |
| Subtotal | 120px | Line total |

**Summary Row:**
- Subtotal: $[X]
- Total Discount: $[X]
- **Total: $[X]**

#### Payment History Table:

| Column | Width | Description |
|--------|-------|-------------|
| Payment # | 100px | Payment ID |
| Date | 120px | Payment date |
| Amount | 120px | Amount paid |
| Method | 100px | Cash/Card/Transfer |
| Reference | 120px | Check#/Transfer# |
| Receipt | 60px | Download link |
| Recorded By | 120px | User name |

**[+ Record New Payment]** - Button

#### Record Payment Dialog:

**Form Fields:**

| Field Name | Type | Required | Notes |
|------------|------|----------|-------|
| Payment Date | Date Picker | Yes | Default: Today |
| Amount | Number | Yes | Max: amount_due |
| Payment Method | Dropdown | Yes | Cash/Card/Bank Transfer/Cheque |
| Reference Number | Text Input | No | Check#, Transaction# |
| Bank Name | Text Input | No | If applicable |
| Receipt File | File Upload | No | PDF/Image |
| Notes | Textarea | No | Optional |

**Buttons:**
- Save Payment
- Cancel

#### Returns Section:

**Returns Table:**

| Column | Width | Description |
|--------|-------|-------------|
| Return # | 100px | Return ID |
| Date | 120px | Return date |
| Items Returned | 100px | Count |
| Total Amount | 120px | Return value |
| Status | 100px | Pending/Approved |
| Actions | 80px | View Details |

**[+ Process Return]** - Button

---

## 5. COLLECTIONS

#### Header Section:
- **Page Title:** Collections & Outstanding Payments
- **Breadcrumb:** Home > Collections

- **Filter Dropdowns:**
  1. **Group By:**
     - Supplier
     - Due Date
     - Payment Status
  
  2. **Status:**
     - All
     - Pending
     - Partial Paid
     - Overdue
  
  3. **Show:**
     - All Invoices
     - With Savings (Bonus/Discount)
     - Due This Week
     - Due This Month

- **Search Field:** Search by supplier name, invoice number

- **Action Buttons:**
  - Export Report
  - Send Payment Reminders

#### Summary Statistics Cards:
- **Total Outstanding:** $[X]
- **Overdue Amount:** $[X]
- **Due This Week:** $[X]
- **Due This Month:** $[X]
- **Total Suppliers with Balance:** [X]

#### Collections Table (Grouped by Supplier):

**Parent Row (Supplier Summary):**

| Column | Width | Description |
|--------|-------|-------------|
| Supplier Name | 250px | Company name (Bold) |
| Total Outstanding | 150px | Sum of all invoices |
| Overdue Amount | 150px | Overdue invoices only |
| Invoices Count | 100px | # of unpaid invoices |
| Actions | 100px | Pay All, View Details |

**Child Rows (Individual Invoices - Expandable):**

| Column | Width | Description |
|--------|-------|-------------|
| Invoice # | 120px | Invoice number |
| Date | 100px | Invoice date |
| Amount Due | 120px | Balance |
| Due Date | 100px | Payment deadline |
| Days Overdue | 80px | If overdue |
| Savings | 100px | Discount/Bonus value |
| Actions | 120px | View, Pay |

**Color Coding:**
- **Red Row:** Overdue invoices
- **Orange Row:** Due within 3 days
- **Yellow Row:** Due within 7 days

#### Quick Payment Dialog:

**Form Fields:**

| Field Name | Type | Required | Notes |
|------------|------|----------|-------|
| Selected Invoices | List | - | Read-only, pre-selected |
| Total Amount Due | Currency | - | Read-only, sum |
| Payment Amount | Number | Yes | Max: total due |
| Payment Date | Date Picker | Yes | Default: Today |
| Payment Method | Dropdown | Yes | Cash/Card/Transfer |
| Reference | Text Input | No | Transaction# |
| Apply To | Radio | Yes | Oldest First/Newest First |
| Receipt File | File Upload | No | PDF/Image |

**Buttons:**
- Process Payment
- Cancel

---

## 6. POINT OF SALE (POS)

#### Header Section:
- **Page Title:** Point of Sale
- **Current User:** [Cashier Name]
- **Date/Time:** Live clock
- **Quick Actions:**
  - New Sale (Clear current)
  - Process Return
  - End of Day Report

#### Layout: Two-Column Design

### LEFT COLUMN: Product Selection

#### Search Bar:
- **Barcode Scanner Input:**
  - Placeholder: "Scan barcode or search medicine..."
  - Icon: Barcode scanner icon
  - Auto-focus on page load
  - Enter key adds to cart

#### Quick Access Grid:
- **Section Title:** Quick Access
- **Layout:** 4 columns × 5 rows grid
- **Card Design:**
  ```
  [Medicine Name]
  $[Price]
  [Stock: X]
  ```
- **Features:**
  - Click to add to cart
  - Pin/Unpin button
  - Auto-populated with most sold items
  - Customizable positions

#### All Products List:
- **Section Title:** All Medicines
- **Layout:** Scrollable list
- **List Item Design:**
  ```
  [Trade Name] - [Scientific Name]
  [Type] | [Size] | $[Price] | Stock: [X]
  [Add to Cart Button]
  ```
- **Features:**
  - Search filter (from header search)
  - Category tabs filter
  - Infinite scroll

### RIGHT COLUMN: Shopping Cart

#### Cart Items Section:

**Cart Items Table:**

| Column | Width | Description |
|--------|-------|-------------|
| Medicine | 200px | Trade name + scientific name |
| Type | 80px | Pack or Strip |
| Quantity | 120px | +/- buttons with input |
| Unit Price | 100px | Price per unit |
| Subtotal | 100px | quantity × price |
| Actions | 60px | Remove item |

**Features:**
- Click quantity to edit
- Switch between Pack/Strip pricing
- Auto-calculate subtotals

#### Cart Summary:
```
Items Count: [X] items
Subtotal: $[X.XX]
Discount: -$[X.XX] [Edit button]
Tax: $[X.XX]
─────────────────
TOTAL: $[X.XX] (Large, Bold)
```

#### Discount Section (Collapsible):

**Form Fields:**

| Field | Type | Notes |
|-------|------|-------|
| Discount Type | Radio | Percentage / Fixed Amount |
| Discount Value | Number | Based on type |
| Reason | Text | Optional |

#### Payment Section:

**Form Fields:**

| Field Name | Type | Required | Notes |
|------------|------|----------|-------|
| Payment Method | Tabs | Yes | Cash / Card / Mobile / Credit |
| Customer | Autocomplete | No | Optional, search by phone |
| Received Amount | Number | If Cash | Auto-focus |
| Change | Number | Read-only | Auto-calculated |
| Notes | Textarea | No | Optional |

**Buttons:**
- **Complete Sale** (Large, Primary, Green)
- **Hold Sale** (Secondary)
- **Clear Cart** (Secondary, Red)

#### Receipt Preview (After Sale):
- Display printable receipt
- Buttons:
  - Print Receipt
  - Email Receipt
  - New Sale
  - View Sale Details

---

## 7. SALES HISTORY

#### Header Section:
- **Search Field:** Search by sale number, customer

- **Filter Dropdowns:**
  1. **Date Range:**
     - Today
     - Yesterday
     - Last 7 Days
     - Last 30 Days
     - This Month
     - Last Month
     - Custom Range (Date Picker)
  
  2. **Cashier:**
     - All Cashiers
     - [Dynamic user list]
  
  3. **Payment Method:**
     - All Methods
     - Cash
     - Card
     - Mobile
     - Credit
  
  4. **Status:**
     - All
     - Completed
     - Voided

- **Action Buttons:**
  - Export to Excel
  - Print Report

#### Summary Statistics (Based on Filters):
- **Total Sales:** [X] transactions
- **Total Revenue:** $[X]
- **Total Profit:** $[X]
- **Average Transaction:** $[X]

#### Sales Table:

| Column | Type | Width | Sortable | Notes |
|--------|------|-------|----------|-------|
| Sale # | Text | 120px | Yes | Clickable link |
| Date/Time | DateTime | 150px | Yes | Full timestamp |
| Customer | Text | 150px | No | Name or "Walk-in" |
| Items Count | Number | 80px | Yes | # of items |
| Subtotal | Currency | 100px | Yes | Before discount |
| Discount | Currency | 100px | Yes | Discount applied |
| Total Amount | Currency | 120px | Yes | Final amount |
| Payment Method | Badge | 100px | No | Color-coded |
| Cashier | Text | 120px | Yes | Employee name |
| Status | Badge | 100px | Yes | Completed/Voided |
| Actions | Icons | 120px | No | View, Print, Void |

**Table Features:**
- Pagination: 50 items per page
- Row click: Open Sale Details
- Export selected rows
- Void sale (if authorized)

**Payment Method Colors:**
- **Green:** Cash
- **Blue:** Card
- **Purple:** Mobile
- **Orange:** Credit

---

### Sale Details Page

#### Header Section:
- **Breadcrumb:** Home > Sales > [Sale #]
- **Action Buttons:**
  - Print Receipt
  - Email Receipt
  - Void Sale (if not voided)
  - Process Return

#### Sale Information Card:

| Field | Value |
|-------|-------|
| Sale Number | [Value] |
| Date/Time | [DateTime] |
| Customer | [Name or "Walk-in Customer"] |
| Cashier | [User Name] |
| Payment Method | [Badge] |
| Status | [Badge] |

#### Sale Items Table:

| Column | Width | Description |
|--------|-------|-------------|
| Medicine Name | 250px | Trade + Scientific name |
| Batch Number | 120px | Batch used |
| Unit Type | 80px | Pack/Strip |
| Quantity | 80px | Amount sold |
| Unit Price | 100px | Price per unit |
| Discount | 100px | Item discount |
| Subtotal | 120px | Line total |

**Summary:**
```
Subtotal: $[X.XX]
Discount: -$[X.XX]
Tax: $[X.XX]
────────────────
TOTAL: $[X.XX]

Payment Method: [Method]
Received: $[X.XX]
Change: $[X.XX]
```

#### Return History (if any):

**Returns Table:**

| Column | Width | Description |
|--------|-------|-------------|
| Return # | 100px | Return ID |
| Date | 120px | Return date |
| Items | 80px | Items returned count |
| Refund Amount | 120px | Amount refunded |
| Method | 100px | Refund method |
| Status | 100px | Status badge |
| Actions | 80px | View Details |

---

## 8. RETURNS MANAGEMENT

#### Header Section:
- **Tab Navigation:**
  - Customer Returns
  - Supplier Returns

- **Filter Dropdowns:**
  1. **Date Range:**
     - Today
     - Last 7 Days
     - Last 30 Days
     - Custom Range
  
  2. **Status:**
     - All
     - Pending
     - Approved
     - Completed
  
  3. **Reason (Customer Returns):**
     - All
     - Expired
     - Damaged
     - Wrong Item
     - Customer Request

- **Action Buttons:**
  - **Process New Return** (Primary)
  - Export Report

### 8.1 Customer Returns Tab

#### Returns Table:

| Column | Type | Width | Sortable |
|--------|------|-------|----------|
| Return # | Text | 120px | Yes |
| Date | DateTime | 150px | Yes |
| Original Sale # | Link | 120px | Yes |
| Customer | Text | 150px | No |
| Items Count | Number | 80px | Yes |
| Total Refund | Currency | 120px | Yes |
| Refund Method | Badge | 100px | No |
| Reason | Text | 150px | No |
| Processed By | Text | 120px | Yes |
| Status | Badge | 100px | Yes |
| Actions | Icons | 100px | No |

#### Process Customer Return Dialog:

**Step 1: Select Original Sale**

| Field | Type | Notes |
|-------|------|-------|
| Sale Number | Text Input | Search sale |
| OR Customer Phone | Text Input | Find customer sales |

**Step 2: Select Items to Return**

**Items Table:**

| Column | Type | Notes |
|--------|------|-------|
| Medicine | Text | Read-only |
| Unit Type | Text | Pack/Strip |
| Original Qty | Number | Read-only |
| Return Qty | Number Input | Max: original qty |
| Unit Price | Currency | Read-only |
| Reason | Dropdown | Required |
| Notes | Text Input | Optional |
| Subtotal | Currency | Auto-calc |

**Reasons:**
- Expired Medicine
- Damaged Product
- Wrong Item
- Customer Request
- Quality Issue
- Other

**Step 3: Refund Details**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Total Refund | Currency | - | Read-only |
| Refund Method | Radio | Yes | Cash/Card/Credit/Exchange |
| Notes | Textarea | No | Optional |

**Buttons:**
- Process Return
- Cancel

### 8.2 Supplier Returns Tab

#### Returns Table:

| Column | Type | Width | Sortable |
|--------|------|-------|----------|
| Return # | Text | 120px | Yes |
| Date | Date | 120px | Yes |
| Supplier | Text | 180px | Yes |
| Invoice # | Link | 120px | Yes |
| Items Count | Number | 80px | Yes |
| Total Amount | Currency | 120px | Yes |
| Reason | Text | 150px | No |
| Status | Badge | 100px | Yes |
| Actions | Icons | 120px | No |

**Status Options:**
- Pending (awaiting approval)
- Approved (accepted by supplier)
- Completed (credit applied)
- Rejected (denied by supplier)

#### Process Supplier Return Dialog:

**Step 1: Select Invoice**

| Field | Type | Notes |
|-------|------|-------|
| Supplier | Dropdown | Select supplier first |
| Invoice | Dropdown | Filter by selected supplier |

**Step 2: Select Items to Return**

**Items Table:**

| Column | Type | Notes |
|--------|------|-------|
| Medicine | Text | Read-only |
| Batch Number | Text | Read-only |
| Original Qty | Number | Purchased quantity |
| Return Qty | Number Input | Max: current stock |
| Unit Cost | Currency | Original cost |
| Reason | Dropdown | Required |
| Notes | Text Input | Optional |
| Subtotal | Currency | Auto-calc |

**Reasons:**
- Expired Before Sale
- Damaged in Transit
- Wrong Item Delivered
- Quality Issue
- Defective Product
- Other

**Step 3: Return Summary**

| Field | Type | Notes |
|-------|------|-------|
| Total Return Amount | Currency | Read-only |
| Adjust Invoice Balance | Checkbox | Deduct from amount_due |
| Return Stock to Inventory | Checkbox | Remove from stock |
| Expected Credit Date | Date Picker | Optional |
| Notes | Textarea | Optional |

**Buttons:**
- Submit Return
- Cancel

---

## 9. REPORTS

### a. Earnings Report

#### Header Section:
- **Page Title:** Earnings & Profitability Report
- **Breadcrumb:** Home > Reports > Earnings

#### Filter Section:

| Filter | Type | Options |
|--------|------|---------|
| Date Range | Tabs + Date Picker | Today / This Week / This Month / Last Month / Custom |
| Group By | Dropdown | Date / Category / Supplier / Product |
| Compare With | Dropdown | None / Previous Period / Same Period Last Year |

**Action Buttons:**
- Export to PDF
- Export to Excel
- Print Report
- Schedule Email

#### Summary Cards:

| Card | Value | Change | Color |
|------|-------|--------|-------|
| Total Revenue | $[X] | +[X]% vs previous | Green |
| Total Cost | $[X] | +[X]% vs previous | Blue |
| Gross Profit | $[X] | +[X]% vs previous | Green |
| Net Profit | $[X] | +[X]% vs previous | Green |
| Profit Margin | [X]% | +[X]pp vs previous | Yellow |
| Avg Transaction | $[X] | +[X]% vs previous | Blue |

#### Earnings Chart:
- **Type:** Line Chart (Dual Axis)
- **Left Y-Axis:** Revenue & Cost ($)
- **Right Y-Axis:** Profit Margin (%)
- **X-Axis:** Time period (based on grouping)
- **Lines:**
  - Revenue (Blue)
  - Cost (Red)
  - Profit (Green)
  - Profit Margin % (Orange)

#### Detailed Earnings Table:

| Column | Width | Description |
|--------|-------|-------------|
| Period | 150px | Date or grouping |
| Transactions | 100px | # of sales |
| Revenue | 120px | Total sales |
| Cost of Goods | 120px | Total cost |
| Gross Profit | 120px | Revenue - Cost |
| Profit Margin % | 100px | (Profit/Revenue)×100 |
| Avg Transaction | 120px | Revenue/Transactions |

**Expandable Rows (if grouped):**
- Show individual items within group
- Sub-totals for each group

#### Breakdown Section:

**Tabs:**
1. **By Category:**
   - Pie Chart showing revenue distribution
   - Table with category-wise breakdown

2. **By Payment Method:**
   - Bar Chart showing payment methods
   - Table with cash/card/credit breakdown

3. **By Product:**
   - Top 10 most profitable products
   - Top 10 most sold products
   - Worst performing products

4. **By Cashier:**
   - Leaderboard of cashiers
   - Sales performance comparison

### b. Daily Sales Report ("Sells Today")

#### Header Section:
- **Page Title:** Daily Sales Report
- **Current Date:** [Date with Day Name]
- **Select Date:** Date Picker (Change date)

**Action Buttons:**
- Refresh Data
- Print Report
- Export to PDF

#### Summary Statistics:

**Time Information:**
- Opening Time: [Time]
- Current Time: [Live Clock]
- Last Sale: [X] minutes ago

**Sales Statistics:**
| Metric | Value |
|--------|-------|
| Total Transactions | [X] sales |
| Total Items Sold | [X] items |
| Total Revenue | $[X] |
| Total Profit | $[X] |
| Average Transaction | $[X] |
| Largest Sale | $[X] |
| Smallest Sale | $[X] |

#### Sales by Hour Chart:
- **Type:** Bar Chart
- **X-Axis:** Hours (6 AM - 10 PM)
- **Y-Axis:** Number of transactions
- **Highlight:** Busiest hour in different color

#### Payment Methods Breakdown:

**Pie Chart + Table:**

| Payment Method | Transactions | Amount | Percentage |
|----------------|--------------|--------|------------|
| Cash | [X] | $[X] | [X]% |
| Card | [X] | $[X] | [X]% |
| Mobile | [X] | $[X] | [X]% |
| Credit | [X] | $[X] | [X]% |

#### Today's Transactions Table:

| Column | Type | Width | Notes |
|--------|------|-------|-------|
| Time | Time | 80px | HH:MM AM/PM |
| Sale # | Link | 120px | Click to view |
| Customer | Text | 150px | Name or "Walk-in" |
| Items | Number | 60px | Items count |
| Subtotal | Currency | 100px | Before discount |
| Discount | Currency | 100px | Discount applied |
| Total | Currency | 120px | Final amount |
| Profit | Currency | 100px | Total - Cost |
| Payment | Badge | 100px | Method |
| Cashier | Text | 120px | Employee |
| Actions | Icons | 80px | View, Print |

**Features:**
- Auto-refresh every 30 seconds
- Running total at bottom
- Filter by cashier
- Filter by payment method

#### Top Selling Products Today:

**Table:**

| Rank | Medicine Name | Quantity Sold | Revenue | Profit |
|------|---------------|---------------|---------|--------|
| 1 | [Name] | [X] | $[X] | $[X] |
| 2 | [Name] | [X] | $[X] | $[X] |
| 3 | [Name] | [X] | $[X] | $[X] |
| ... | ... | ... | ... | ... |

---

## 10. USER MANAGEMENT

#### Header Section:
- **Search Field:** Search by name, username, email

- **Filter Dropdowns:**
  1. **Role:**
     - All Roles
     - Admin
     - Pharmacist
     - Cashier
     - Technician
  
  2. **Status:**
     - All
     - Active
     - Inactive
     - Suspended

- **Action Buttons:**
  - **Add New User** (Primary)
  - Export Users List

#### Users Table:

| Column | Type | Width | Sortable | Notes |
|--------|------|-------|----------|-------|
| Username | Text | 120px | Yes | Unique ID |
| Full Name | Text | 180px | Yes | Display name |
| Email | Text | 200px | Yes | Contact email |
| Phone | Text | 120px | No | Contact number |
| Role | Badge | 100px | Yes | Color-coded |
| Status | Badge | 100px | Yes | Active/Inactive |
| Last Login | DateTime | 150px | Yes | Last access |
| Created Date | Date | 120px | Yes | Account created |
| Actions | Icons | 120px | No | View, Edit, Delete |

**Role Colors:**
- **Red:** Admin
- **Blue:** Pharmacist
- **Green:** Cashier
- **Gray:** Technician

#### Add/Edit User Dialog:

**Form Fields:**

| Field Name | Type | Required | Validation | Notes |
|------------|------|----------|------------|-------|
| Full Name | Text Input | Yes | Min 2 chars | Display name |
| Username | Text Input | Yes | Unique, min 3 | Login ID |
| Email | Email Input | Yes | Valid email, unique | - |
| Phone | Text Input | No | Valid phone | Optional |
| Password | Password Input | Yes (Add only) | Min 8 chars | Strong password |
| Confirm Password | Password Input | Yes (Add only) | Must match | Confirmation |
| Role | Dropdown | Yes | - | Admin/Pharmacist/Cashier |
| Status | Radio Buttons | Yes | - | Active/Inactive |

**Permissions Section (based on Role):**

**Admin Permissions:**
- All access
- User management
- Settings management
- Financial reports access

**Pharmacist Permissions:**
- Inventory management
- Supplier management
- Purchase invoices
- All reports access
- POS access

**Cashier Permissions:**
- POS access only
- View inventory (read-only)
- Process returns
- View own sales

**Buttons:**
- Save User
- Save & Add Another
- Cancel

---

## 11. SETTINGS

### Tab Navigation:
1. General Settings
2. Notification Settings
3. Stock Alert Settings
4. System Settings

### 11.1 General Settings Tab

#### Business Information:

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Pharmacy Name | Text Input | Yes | Business name |
| Address | Textarea | Yes | Full address |
| Phone | Text Input | Yes | Contact number |
| Email | Email Input | Yes | Business email |
| License Number | Text Input | No | Pharmacy license |
| Tax ID | Text Input | No | Tax registration |
| Currency | Dropdown | Yes | USD, IQD, etc. |
| Date Format | Dropdown | Yes | DD/MM/YYYY, etc. |
| Time Zone | Dropdown | Yes | Timezone selection |

#### Receipt Settings:

| Field | Type | Notes |
|-------|------|-------|
| Show Logo | Checkbox | Display logo on receipt |
| Logo File | File Upload | Image file |
| Receipt Header | Textarea | Custom header text |
| Receipt Footer | Textarea | Custom footer text |
| Show Barcode | Checkbox | Show sale barcode |
| Show Pharmacist Info | Checkbox | Show pharmacist name |
| Auto Print | Checkbox | Auto-print after sale |

**Buttons:**
- Save Changes
- Reset to Default

### 11.2 Notification Settings Tab

#### Email Notifications:

| Notification Type | Enabled | Recipients |
|-------------------|---------|------------|
| Expiry Alerts (30 days) | Checkbox | Email list input |
| Low Stock Alerts | Checkbox | Email list input |
| Payment Due Reminders | Checkbox | Email list input |
| Daily Sales Summary | Checkbox | Email list input |
| Overdue Payments | Checkbox | Email list input |

#### SMS Notifications:

| Notification Type | Enabled | Phone Numbers |
|-------------------|---------|---------------|
| Payment Due (2 days before) | Checkbox | Phone list input |
| Critical Low Stock | Checkbox | Phone list input |
| Expired Medicines | Checkbox | Phone list input |

#### In-App Notifications:

| Notification Type | Enabled | Show on Dashboard |
|-------------------|---------|-------------------|
| All Alerts | Checkbox | Checkbox |
| Low Stock | Checkbox | Checkbox |
| Expiring Medicines | Checkbox | Checkbox |
| Payment Reminders | Checkbox | Checkbox |

**Buttons:**
- Save Notification Settings
- Test Notification

### 11.3 Stock Alert Settings Tab

#### Expiry Management:

| Setting | Type | Default | Notes |
|---------|------|---------|-------|
| Expiry Alert Days | Number Input | 30 | Days before expiry |
| Critical Expiry Days | Number Input | 7 | Critical warning |
| Auto-Alert Frequency | Dropdown | Daily | Daily/Weekly |
| Alert Time | Time Picker | 08:00 AM | When to send |

#### Stock Level Settings:

| Setting | Type | Default | Notes |
|---------|------|---------|-------|
| Low Stock Threshold | Number Input | 10 | Default min level |
| Critical Stock Threshold | Number Input | 5 | Critical level |
| Auto Reorder | Checkbox | Off | Enable auto-reorder |
| Reorder Multiplier | Number Input | 2 | Reorder qty = min × multiplier |

**Buttons:**
- Save Alert Settings
- Apply to All Products

### 11.4 System Settings Tab

#### Database Backup:

| Setting | Type | Notes |
|---------|------|-------|
| Auto Backup | Checkbox | Enable automatic backup |
| Backup Frequency | Dropdown | Daily/Weekly/Monthly |
| Backup Time | Time Picker | When to backup |
| Backup Location | Text Input | Path or cloud storage |
| Last Backup | Display | Show last backup date |

**Buttons:**
- Backup Now
- Restore from Backup
- Download Backup

#### Security Settings:

| Setting | Type | Default |
|---------|------|---------|
| Session Timeout | Number Input | 30 min |
| Password Min Length | Number Input | 8 chars |
| Require Strong Password | Checkbox | Enabled |
| Two-Factor Authentication | Checkbox | Disabled |
| Login Attempts Limit | Number Input | 5 |
| Lockout Duration | Number Input | 15 min |

#### System Maintenance:

| Action | Description | Button |
|--------|-------------|--------|
| Clear Cache | Clear application cache | Clear Cache |
| Rebuild Indexes | Optimize database indexes | Rebuild |
| Archive Old Data | Move old data to archive | Archive |
| System Logs | View system logs | View Logs |

**Buttons:**
- Save System Settings

---

## DATABASE SCHEMA

### Complete Schema SQL:

```sql
-- ============================================
-- USERS & AUTHENTICATION
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'PHARMACIST', 'CASHIER', 'TECHNICIAN')),
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')),
    phone VARCHAR(20),
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ============================================
-- MEDICINES & INVENTORY
-- ============================================

CREATE TABLE medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trade_name VARCHAR(200) NOT NULL,
    scientific_name VARCHAR(200) NOT NULL,
    barcode VARCHAR(50) UNIQUE NOT NULL,
    medicine_type VARCHAR(50) NOT NULL CHECK (medicine_type IN ('TABLET', 'CAPSULE', 'SYRUP', 'INJECTION', 'CREAM', 'OINTMENT', 'DROPS', 'SPRAY', 'INHALER')),
    size_dose VARCHAR(50) NOT NULL,
    strips_per_pack INTEGER DEFAULT 1 CHECK (strips_per_pack >= 1),
    pack_price DECIMAL(10, 2) NOT NULL CHECK (pack_price >= 0),
    strip_price DECIMAL(10, 2) NOT NULL CHECK (strip_price >= 0),
    current_stock INTEGER DEFAULT 0 CHECK (current_stock >= 0),
    min_stock_level INTEGER DEFAULT 10,
    reorder_point INTEGER DEFAULT 20,
    stock_status VARCHAR(20) DEFAULT 'IN_STOCK' CHECK (stock_status IN ('IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK')),
    category VARCHAR(100),
    manufacturer VARCHAR(200),
    storage_location VARCHAR(100),
    description TEXT,
    active_ingredient VARCHAR(200),
    requires_prescription BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_medicines_barcode ON medicines(barcode);
CREATE INDEX idx_medicines_trade_name ON medicines(trade_name);
CREATE INDEX idx_medicines_scientific_name ON medicines(scientific_name);
CREATE INDEX idx_medicines_stock_status ON medicines(stock_status);
CREATE INDEX idx_medicines_category ON medicines(category);

-- ============================================
-- MEDICINE BATCHES
-- ============================================

CREATE TABLE medicine_batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    batch_number VARCHAR(100) NOT NULL,
    supplier_id UUID NOT NULL REFERENCES suppliers(id),
    invoice_id UUID REFERENCES supplier_invoices(id),
    quantity_received INTEGER NOT NULL CHECK (quantity_received > 0),
    bonus_quantity INTEGER DEFAULT 0 CHECK (bonus_quantity >= 0),
    current_quantity INTEGER NOT NULL CHECK (current_quantity >= 0),
    discount_percent DECIMAL(5, 2) DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 100),
    original_cost_price DECIMAL(10, 2) NOT NULL CHECK (original_cost_price >= 0),
    effective_cost_price DECIMAL(10, 2) NOT NULL CHECK (effective_cost_price >= 0),
    expiry_date DATE NOT NULL,
    manufacturing_date DATE,
    arrival_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'EXPIRED', 'RECALLED', 'FINISHED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(batch_number, medicine_id)
);

CREATE INDEX idx_batches_medicine_id ON medicine_batches(medicine_id);
CREATE INDEX idx_batches_expiry_date ON medicine_batches(expiry_date);
CREATE INDEX idx_batches_supplier_id ON medicine_batches(supplier_id);
CREATE INDEX idx_batches_status ON medicine_batches(status);

-- ============================================
-- SUPPLIERS
-- ============================================

CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(200) NOT NULL,
    supplier_code VARCHAR(50) UNIQUE NOT NULL,
    contact_person VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    tax_id VARCHAR(50),
    payment_terms VARCHAR(100),
    credit_limit DECIMAL(12, 2),
    current_balance DECIMAL(12, 2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'BLOCKED')),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_suppliers_company_name ON suppliers(company_name);
CREATE INDEX idx_suppliers_status ON suppliers(status);

-- ============================================
-- SUPPLIER MEDICINES (MANY-TO-MANY)
-- ============================================

CREATE TABLE supplier_medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_id UUID NOT NULL REFERENCES suppliers(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    is_primary BOOLEAN DEFAULT FALSE,
    supplier_price DECIMAL(10, 2) NOT NULL,
    lead_time_days INTEGER,
    last_order_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(supplier_id, medicine_id)
);

CREATE INDEX idx_supplier_medicines_supplier ON supplier_medicines(supplier_id);
CREATE INDEX idx_supplier_medicines_medicine ON supplier_medicines(medicine_id);

-- ============================================
-- SUPPLIER INVOICES
-- ============================================

CREATE TABLE supplier_invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_number VARCHAR(100) UNIQUE NOT NULL,
    supplier_id UUID NOT NULL REFERENCES suppliers(id),
    invoice_file_url VARCHAR(500),
    arrival_date DATE DEFAULT CURRENT_DATE,
    total_amount DECIMAL(12, 2) NOT NULL CHECK (total_amount >= 0),
    amount_due DECIMAL(12, 2) NOT NULL CHECK (amount_due >= 0),
    amount_paid DECIMAL(12, 2) DEFAULT 0 CHECK (amount_paid >= 0),
    payment_due_date DATE,
    payment_status VARCHAR(20) DEFAULT 'PENDING' CHECK (payment_status IN ('PENDING', 'PARTIAL', 'PAID', 'OVERDUE', 'CANCELLED')),
    payment_receipt_url VARCHAR(500),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_invoices_number ON supplier_invoices(invoice_number);
CREATE INDEX idx_invoices_supplier ON supplier_invoices(supplier_id);
CREATE INDEX idx_invoices_status ON supplier_invoices(payment_status);
CREATE INDEX idx_invoices_due_date ON supplier_invoices(payment_due_date);

-- ============================================
-- INVOICE ITEMS
-- ============================================

CREATE TABLE invoice_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES supplier_invoices(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id),
    batch_number VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    bonus_quantity INTEGER DEFAULT 0 CHECK (bonus_quantity >= 0),
    unit_price DECIMAL(10, 2) NOT NULL CHECK (unit_price >= 0),
    discount_percent DECIMAL(5, 2) DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 100),
    total_amount DECIMAL(12, 2) NOT NULL CHECK (total_amount >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoice_id);
CREATE INDEX idx_invoice_items_medicine ON invoice_items(medicine_id);

-- ============================================
-- PAYMENTS
-- ============================================

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_number VARCHAR(100) UNIQUE NOT NULL DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES supplier_invoices(id),
    supplier_id UUID NOT NULL REFERENCES suppliers(id),
    amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
    payment_date DATE DEFAULT CURRENT_DATE,
    payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('CASH', 'CARD', 'BANK_TRANSFER', 'CHEQUE', 'MOBILE')),
    reference_number VARCHAR(100),
    bank_name VARCHAR(100),
    cheque_number VARCHAR(50),
    receipt_url VARCHAR(500),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_invoice ON payments(invoice_id);
CREATE INDEX idx_payments_supplier ON payments(supplier_id);
CREATE INDEX idx_payments_date ON payments(payment_date);

-- ============================================
-- CUSTOMERS
-- ============================================

CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(100),
    address TEXT,
    date_of_birth DATE,
    loyalty_number VARCHAR(50) UNIQUE,
    loyalty_points INTEGER DEFAULT 0,
    credit_limit DECIMAL(12, 2),
    current_balance DECIMAL(12, 2) DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_loyalty ON customers(loyalty_number);

-- ============================================
-- SALES
-- ============================================

CREATE TABLE sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_number VARCHAR(100) UNIQUE NOT NULL DEFAULT gen_random_uuid(),
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    customer_id UUID REFERENCES customers(id),
    cashier_id UUID NOT NULL REFERENCES users(id),
    subtotal DECIMAL(12, 2) NOT NULL CHECK (subtotal >= 0),
    discount_type VARCHAR(20) CHECK (discount_type IN ('PERCENTAGE', 'FIXED', NULL)),
    discount_value DECIMAL(10, 2),
    discount_amount DECIMAL(10, 2) DEFAULT 0 CHECK (discount_amount >= 0),
    tax_amount DECIMAL(10, 2) DEFAULT 0 CHECK (tax_amount >= 0),
    total_amount DECIMAL(12, 2) NOT NULL CHECK (total_amount >= 0),
    payment_method VARCHAR(50) NOT NULL CHECK (payment_method IN ('CASH', 'CARD', 'MOBILE', 'CREDIT')),
    received_amount DECIMAL(12, 2),
    change_amount DECIMAL(12, 2),
    status VARCHAR(20) DEFAULT 'COMPLETED' CHECK (status IN ('COMPLETED', 'PENDING', 'CANCELLED', 'VOIDED')),
    notes TEXT,
    void_reason TEXT,
    voided_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sales_number ON sales(sale_number);
CREATE INDEX idx_sales_date ON sales(sale_date);
CREATE INDEX idx_sales_cashier ON sales(cashier_id);
CREATE INDEX idx_sales_status ON sales(status);
CREATE INDEX idx_sales_customer ON sales(customer_id);

-- ============================================
-- SALE ITEMS
-- ============================================

CREATE TABLE sale_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_id UUID NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id),
    batch_id UUID NOT NULL REFERENCES medicine_batches(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit VARCHAR(10) NOT NULL CHECK (unit IN ('PACK', 'STRIP')),
    unit_price DECIMAL(10, 2) NOT NULL CHECK (unit_price >= 0),
    discount DECIMAL(10, 2) DEFAULT 0 CHECK (discount >= 0),
    subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sale_items_sale ON sale_items(sale_id);
CREATE INDEX idx_sale_items_medicine ON sale_items(medicine_id);
CREATE INDEX idx_sale_items_batch ON sale_items(batch_id);

-- ============================================
-- POS QUICK ACCESS
-- ============================================

CREATE TABLE pos_quick_access (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID UNIQUE NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    sales_count INTEGER DEFAULT 0,
    last_used TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pos_quick_position ON pos_quick_access(position);
CREATE INDEX idx_pos_quick_sales ON pos_quick_access(sales_count DESC);

-- ============================================
-- RETURNS (CUSTOMER)
-- ============================================

CREATE TABLE returns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_number VARCHAR(100) UNIQUE NOT NULL DEFAULT gen_random_uuid(),
    original_sale_id UUID NOT NULL REFERENCES sales(id),
    return_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_refund DECIMAL(12, 2) NOT NULL CHECK (total_refund >= 0),
    refund_method VARCHAR(50) NOT NULL CHECK (refund_method IN ('CASH', 'CARD', 'CREDIT', 'EXCHANGE')),
    processed_by_id UUID NOT NULL REFERENCES users(id),
    status VARCHAR(20) DEFAULT 'COMPLETED' CHECK (status IN ('PENDING', 'COMPLETED', 'CANCELLED')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_returns_sale ON returns(original_sale_id);
CREATE INDEX idx_returns_date ON returns(return_date);
CREATE INDEX idx_returns_status ON returns(status);

-- ============================================
-- RETURN ITEMS (CUSTOMER)
-- ============================================

CREATE TABLE return_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_id UUID NOT NULL REFERENCES returns(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id),
    batch_id UUID NOT NULL REFERENCES medicine_batches(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit VARCHAR(10) NOT NULL CHECK (unit IN ('PACK', 'STRIP')),
    unit_price DECIMAL(10, 2) NOT NULL CHECK (unit_price >= 0),
    subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
    reason VARCHAR(100) NOT NULL CHECK (reason IN ('EXPIRED', 'DAMAGED', 'WRONG_ITEM', 'CUSTOMER_REQUEST', 'QUALITY_ISSUE', 'OTHER')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_return_items_return ON return_items(return_id);
CREATE INDEX idx_return_items_medicine ON return_items(medicine_id);

-- ============================================
-- SUPPLIER RETURNS
-- ============================================

CREATE TABLE supplier_returns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_number VARCHAR(100) UNIQUE NOT NULL DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES supplier_invoices(id),
    supplier_id UUID NOT NULL REFERENCES suppliers(id),
    return_date DATE DEFAULT CURRENT_DATE,
    total_amount DECIMAL(12, 2) NOT NULL CHECK (total_amount >= 0),
    status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'COMPLETED', 'REJECTED')),
    reason TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_supplier_returns_invoice ON supplier_returns(invoice_id);
CREATE INDEX idx_supplier_returns_supplier ON supplier_returns(supplier_id);
CREATE INDEX idx_supplier_returns_status ON supplier_returns(status);

-- ============================================
-- SUPPLIER RETURN ITEMS
-- ============================================

CREATE TABLE supplier_return_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_id UUID NOT NULL REFERENCES supplier_returns(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id),
    batch_number VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10, 2) NOT NULL CHECK (unit_price >= 0),
    total_amount DECIMAL(10, 2) NOT NULL CHECK (total_amount >= 0),
    reason VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_supplier_return_items_return ON supplier_return_items(return_id);
CREATE INDEX idx_supplier_return_items_medicine ON supplier_return_items(medicine_id);

-- ============================================
-- STOCK MOVEMENTS
-- ============================================

CREATE TABLE stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID NOT NULL REFERENCES medicines(id),
    movement_type VARCHAR(50) NOT NULL CHECK (movement_type IN ('PURCHASE', 'SALE', 'RETURN', 'ADJUSTMENT', 'TRANSFER', 'EXPIRED', 'DAMAGED')),
    quantity INTEGER NOT NULL,
    previous_qty INTEGER NOT NULL,
    new_qty INTEGER NOT NULL,
    reference VARCHAR(200),
    reason TEXT,
    notes TEXT,
    performed_by_id UUID NOT NULL REFERENCES users(id),
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_movements_medicine ON stock_movements(medicine_id);
CREATE INDEX idx_movements_type ON stock_movements(movement_type);
CREATE INDEX idx_movements_date ON stock_movements(movement_date);
CREATE INDEX idx_movements_user ON stock_movements(performed_by_id);

-- ============================================
-- AUDIT LOG
-- ============================================

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_date ON audit_logs(created_at);

-- ============================================
-- SYSTEM SETTINGS
-- ============================================

CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type VARCHAR(50) NOT NULL CHECK (setting_type IN ('STRING', 'NUMBER', 'BOOLEAN', 'JSON')),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_settings_key ON system_settings(setting_key);
```

---

## API ENDPOINTS SUMMARY

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/logout` - User logout
- POST `/api/auth/refresh` - Refresh token

### Medicines
- GET `/api/medicines` - List all medicines (with filters)
- GET `/api/medicines/:id` - Get medicine details
- POST `/api/medicines` - Add new medicine
- PUT `/api/medicines/:id` - Update medicine
- DELETE `/api/medicines/:id` - Delete medicine
- GET `/api/medicines/barcode/:barcode` - Search by barcode
- GET `/api/medicines/expiring` - Get expiring medicines

### Batches
- GET `/api/medicines/:id/batches` - Get medicine batches
- POST `/api/medicines/:id/batches` - Add new batch
- PUT `/api/batches/:id` - Update batch
- DELETE `/api/batches/:id` - Delete batch

### Suppliers
- GET `/api/suppliers` - List suppliers
- GET `/api/suppliers/:id` - Get supplier details
- POST `/api/suppliers` - Add supplier
- PUT `/api/suppliers/:id` - Update supplier
- DELETE `/api/suppliers/:id` - Delete supplier

### Invoices
- GET `/api/invoices` - List invoices
- GET `/api/invoices/:id` - Get invoice details
- POST `/api/invoices` - Create invoice
- PUT `/api/invoices/:id` - Update invoice
- DELETE `/api/invoices/:id` - Delete invoice

### Payments
- GET `/api/payments` - List payments
- POST `/api/payments` - Record payment
- GET `/api/collections` - Get collections view

### Sales
- GET `/api/sales` - List sales
- GET `/api/sales/:id` - Get sale details
- POST `/api/sales` - Create sale (POS)
- POST `/api/sales/:id/void` - Void sale

### Returns
- GET `/api/returns` - List returns
- GET `/api/returns/:id` - Get return details
- POST `/api/returns` - Process return

### Supplier Returns
- GET `/api/supplier-returns` - List supplier returns
- POST `/api/supplier-returns` - Process supplier return

### Reports
- GET `/api/reports/earnings` - Earnings report
- GET `/api/reports/daily-sales` - Daily sales report
- GET `/api/reports/dashboard` - Dashboard statistics

### Users
- GET `/api/users` - List users
- POST `/api/users` - Add user
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Settings
- GET `/api/settings` - Get all settings
- PUT `/api/settings` - Update settings
